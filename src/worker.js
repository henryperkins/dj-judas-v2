import { EmailMessage } from 'cloudflare:email';

const DEFAULT_BOOKING_FROM = 'booking@thevoicesofjudah.com';
const DEFAULT_BOOKING_RECIPIENTS = [
  'V.O.J@icloud.com',
  'admin@thevoicesofjudah.com',
];
const MAX_BODY_BYTES = 16_000;

const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  preferredContact: 40,
  bestContactTime: 80,
  eventType: 80,
  eventDate: 10,
  eventTime: 5,
  location: 180,
  organization: 120,
  guestCount: 12,
  message: 1200,
  website: 200,
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/booking') {
      return handleBookingRequest(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};

async function handleBookingRequest(request, env) {
  const acceptsJson = request.headers.get('Accept')?.includes('application/json');

  if (request.method !== 'POST') {
    return bookingResponse(
      { ok: false, message: 'Booking requests must be submitted with the form.' },
      405,
      acceptsJson,
    );
  }

  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return bookingResponse(
      { ok: false, message: 'Booking request origin was not accepted.' },
      403,
      acceptsJson,
    );
  }

  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return bookingResponse(
      { ok: false, message: 'Booking request is too large. Please shorten the message and try again.' },
      413,
      acceptsJson,
    );
  }

  let formData;
  try {
    formData = await request.formData();
  } catch (error) {
    return bookingResponse(
      { ok: false, message: 'Booking request could not be read. Please try again or email us directly.' },
      400,
      acceptsJson,
    );
  }

  const fields = readBookingFields(formData);
  if (fields.website) {
    return bookingResponse(
      { ok: true, message: 'Thanks. We will follow up within 24 hours.' },
      200,
      acceptsJson,
    );
  }

  const validationError = validateBookingFields(fields);
  if (validationError) {
    return bookingResponse(
      { ok: false, message: validationError },
      400,
      acceptsJson,
    );
  }

  const requestId = crypto.randomUUID();

  try {
    await sendBookingEmail(env, fields, requestId);
  } catch (error) {
    console.error(JSON.stringify({
      level: 'error',
      event: 'booking_email_failed',
      requestId,
      message: error instanceof Error ? error.message : 'Unknown email error',
    }));

    return bookingResponse(
      { ok: false, message: `Direct booking is temporarily unavailable. Please email ${formatRecipientList(getBookingRecipients(env))} directly.` },
      503,
      acceptsJson,
    );
  }

  return bookingResponse(
    { ok: true, message: 'Booking Request Sent! Thanks for reaching out. We will follow up within a day.' },
    200,
    acceptsJson,
  );
}

function readBookingFields(formData) {
  return Object.fromEntries(
    Object.entries(FIELD_LIMITS).map(([key, maxLength]) => [
      key,
      cleanText(String(formData.get(key) || ''), maxLength),
    ]),
  );
}

function cleanText(value, maxLength) {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function cleanHeader(value, maxLength = 160) {
  return cleanText(value, maxLength).replace(/[\r\n]+/g, ' ');
}

function cleanEmailHeader(value) {
  return cleanHeader(value, 254).replace(/[<>"',;]/g, '');
}

function cleanDisplayName(value) {
  return cleanHeader(value, 80).replace(/["\\]/g, '');
}

function validateBookingFields(fields) {
  const requiredFields = [
    ['name', 'your name'],
    ['email', 'your email'],
    ['phone', 'your phone'],
    ['eventType', 'the event type'],
    ['eventDate', 'the event date'],
    ['eventTime', 'the event time'],
    ['location', 'the event location'],
  ];

  const missingField = requiredFields.find(([key]) => !fields[key]);
  if (missingField) {
    return `Please include ${missingField[1]}.`;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return 'Please enter a valid email address.';
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.eventDate)) {
    return 'Please choose a valid event date.';
  }

  if (fields.eventDate < getTodayDateValue()) {
    return 'Please choose today or a future date.';
  }

  if (!/^\d{2}:\d{2}$/.test(fields.eventTime)) {
    return 'Please choose a valid event time.';
  }

  if (fields.guestCount && (!/^\d+$/.test(fields.guestCount) || Number(fields.guestCount) < 1)) {
    return 'Please enter a valid estimated guest count.';
  }

  return '';
}

function getTodayDateValue() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const byType = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${byType.year}-${byType.month}-${byType.day}`;
}

async function sendBookingEmail(env, fields, requestId) {
  if (!env.BOOKING_EMAIL || typeof env.BOOKING_EMAIL.send !== 'function') {
    throw new Error('BOOKING_EMAIL binding is not configured');
  }

  const bookingFrom = getBookingFrom(env);
  const bookingRecipients = getBookingRecipients(env);
  const subject = cleanHeader(`Booking request ${requestId.slice(0, 8)}: ${fields.eventType} on ${fields.eventDate}`, 120);
  const replyName = cleanDisplayName(fields.name);
  const replyEmail = cleanEmailHeader(fields.email);

  await Promise.all(bookingRecipients.map((bookingTo, index) => {
    const rawMessage = [
      `From: DJ Lee & Voices of Judah <${bookingFrom}>`,
      `To: ${bookingTo}`,
      `Reply-To: "${replyName}" <${replyEmail}>`,
      `Subject: ${subject}`,
      `Message-ID: <${requestId}.${index}@thevoicesofjudah.com>`,
      `Date: ${new Date().toUTCString()}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      '',
      buildBookingEmailBody(fields, requestId),
    ].join('\r\n');

    const message = new EmailMessage(bookingFrom, bookingTo, rawMessage);
    return env.BOOKING_EMAIL.send(message);
  }));
}

function buildBookingEmailBody(fields, requestId) {
  const lines = [
    `Request ID: ${requestId}`,
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Preferred contact method: ${fields.preferredContact || 'Email'}`,
  ];

  if (fields.bestContactTime) {
    lines.push(`Best time to contact: ${fields.bestContactTime}`);
  }

  lines.push(
    `Event type: ${fields.eventType}`,
    `Event date: ${fields.eventDate}`,
    `Event time: ${fields.eventTime}`,
    `Location / venue address: ${fields.location}`,
  );

  if (fields.organization) {
    lines.push(`Church / organization: ${fields.organization}`);
  }

  if (fields.guestCount) {
    lines.push(`Estimated guest count: ${fields.guestCount}`);
  }

  if (fields.message) {
    lines.push('', 'Message:', fields.message);
  }

  lines.push('', 'Sent from thevoicesofjudah.com booking form.');
  return lines.join('\n');
}

function bookingResponse(payload, status, asJson) {
  const headers = {
    'Cache-Control': 'no-store',
  };

  if (asJson) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: {
        ...headers,
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
  }

  return new Response(renderBookingPage(payload), {
    status,
    headers: {
      ...headers,
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}

function renderBookingPage(payload) {
  const title = payload.ok ? 'Booking Request Sent' : 'Booking Request Not Sent';
  const message = escapeHtml(payload.message);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title} | DJ Lee & Voices of Judah</title>
    <link rel="stylesheet" href="/assets/css/styles.css">
  </head>
  <body>
    <main class="section-inner">
      <p class="section-kicker">Booking</p>
      <h1>${title}</h1>
      <p>${message}</p>
      <p><a class="button button--primary" href="/#booking">Back to booking form</a></p>
      <p>Prefer email? <a href="mailto:${DEFAULT_BOOKING_RECIPIENTS.join(',')}">${formatRecipientList(DEFAULT_BOOKING_RECIPIENTS)}</a></p>
    </main>
  </body>
</html>`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBookingFrom(env) {
  return env.BOOKING_FROM || DEFAULT_BOOKING_FROM;
}

function getBookingRecipients(env) {
  const configuredRecipients = String(env.BOOKING_TO || '')
    .split(',')
    .map((recipient) => cleanEmailHeader(recipient))
    .filter(Boolean);

  return configuredRecipients.length ? configuredRecipients : DEFAULT_BOOKING_RECIPIENTS;
}

function formatRecipientList(recipients) {
  if (recipients.length <= 1) return recipients[0] || DEFAULT_BOOKING_RECIPIENTS[0];
  return `${recipients.slice(0, -1).join(', ')} and ${recipients.at(-1)}`;
}
