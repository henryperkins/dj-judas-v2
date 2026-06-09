const navToggle = document.querySelector('[data-nav-toggle]');
const navMenu = document.querySelector('[data-nav-menu]');
const bookingForm = document.querySelector('[data-booking-form]');
const bookingStatus = document.querySelector('[data-booking-status]');
const bookingDateField = document.querySelector('#booking-event-date');
const bookingCopyButton = document.querySelector('[data-booking-copy]');
const enteringLogo = document.querySelector('[data-logo-entering]');

const BOOKING_INBOXES = ['V.O.J@icloud.com', 'admin@thevoicesofjudah.com'];
const BOOKING_INBOX = BOOKING_INBOXES.join(',');
const BOOKING_INBOX_LABEL = `${BOOKING_INBOXES.slice(0, -1).join(', ')} and ${BOOKING_INBOXES.at(-1)}`;
let previouslyFocusedElement = null;
let latestBookingDetails = '';

document.addEventListener('DOMContentLoaded', () => {
  if (!enteringLogo) return;
  window.setTimeout(() => {
    enteringLogo.classList.remove('is-entering');
    enteringLogo.removeAttribute('data-logo-entering');
  }, 220);
});

function closeMenu() {
  if (!navToggle) return;
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
  document.body.classList.remove('nav-open');
  if (previouslyFocusedElement instanceof HTMLElement) {
    previouslyFocusedElement.focus();
  }
  previouslyFocusedElement = null;
}

function getMenuFocusableElements() {
  if (!navMenu) return [];
  const menuItems = Array.from(navMenu.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])'))
    .filter((element) => element instanceof HTMLElement && !element.hasAttribute('disabled'));
  return navToggle ? [navToggle, ...menuItems] : menuItems;
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (!isOpen) previouslyFocusedElement = document.activeElement;
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    document.body.classList.toggle('nav-open', !isOpen);
    if (!isOpen) {
      navMenu.scrollTop = 0;
      const [firstMenuItem] = getMenuFocusableElements();
      firstMenuItem?.focus();
    } else {
      closeMenu();
    }
  });

  navMenu.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
    if (event.key !== 'Tab' || navToggle.getAttribute('aria-expanded') !== 'true') return;

    const focusableElements = getMenuFocusableElements();
    if (!focusableElements.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });
}

function expandTargetDetails(hash) {
  if (!hash || hash === '#') return;
  const id = hash.slice(1);
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) {
    const wasOpen = target.open;
    target.open = true;
    if (!wasOpen) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    }
  }
}

window.addEventListener('hashchange', () => expandTargetDetails(window.location.hash));

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest('a[href^="#"]');
  if (!link) return;
  expandTargetDetails(link.getAttribute('href'));
});

expandTargetDetails(window.location.hash);

function getTodayDateValue() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

function setBookingStatus(message, state) {
  if (!bookingStatus) return;
  bookingStatus.textContent = message;
  if (state) {
    bookingStatus.dataset.state = state;
  } else {
    delete bookingStatus.dataset.state;
  }
}

function getBookingFields(form) {
  const formData = new FormData(form);
  return {
    name: String(formData.get('name') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    preferredContact: String(formData.get('preferredContact') || '').trim(),
    bestContactTime: String(formData.get('bestContactTime') || '').trim(),
    eventType: String(formData.get('eventType') || '').trim(),
    eventDate: String(formData.get('eventDate') || '').trim(),
    eventTime: String(formData.get('eventTime') || '').trim(),
    location: String(formData.get('location') || '').trim(),
    organization: String(formData.get('organization') || '').trim(),
    guestCount: String(formData.get('guestCount') || '').trim(),
    message: String(formData.get('message') || '').trim(),
    website: String(formData.get('website') || '').trim(),
  };
}

function buildBookingDetails(fields) {
  const bodyLines = [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `Preferred contact method: ${fields.preferredContact || 'Email'}`,
  ];

  if (fields.bestContactTime) {
    bodyLines.push(`Best time to contact: ${fields.bestContactTime}`);
  }

  bodyLines.push(
    `Event type: ${fields.eventType}`,
    `Event date: ${fields.eventDate}`,
    `Event time: ${fields.eventTime}`,
    `Location / venue address: ${fields.location}`,
  );

  if (fields.organization) {
    bodyLines.push(`Church / organization: ${fields.organization}`);
  }
  if (fields.guestCount) {
    bodyLines.push(`Estimated guest count: ${fields.guestCount}`);
  }
  if (fields.message) {
    bodyLines.push('', 'Message:', fields.message);
  }
  bodyLines.push('', 'Sent from thevoicesofjudah.com booking form');

  return bodyLines.join('\n');
}

function showFallbackCopy(details) {
  latestBookingDetails = details;
  if (bookingCopyButton instanceof HTMLButtonElement) {
    bookingCopyButton.hidden = false;
  }
}

function hideFallbackCopy() {
  latestBookingDetails = '';
  if (bookingCopyButton instanceof HTMLButtonElement) {
    bookingCopyButton.hidden = true;
  }
}

function openBookingMailto(fields, reason) {
  const subject = `Booking request: ${fields.eventType} on ${fields.eventDate}`;
  const details = buildBookingDetails(fields);
  const mailtoUrl = `mailto:${BOOKING_INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;

  showFallbackCopy(details);
  setBookingStatus(`${reason} Your email client is opening with the booking details addressed to ${BOOKING_INBOX_LABEL}. Send the email to finalize your request. If nothing opens, copy the details below or email ${BOOKING_INBOX_LABEL} directly.`, 'success');
  window.location.href = mailtoUrl;
}

if (bookingDateField instanceof HTMLInputElement) {
  bookingDateField.min = getTodayDateValue();
  bookingDateField.addEventListener('input', () => {
    if (bookingDateField.value && bookingDateField.value < getTodayDateValue()) {
      bookingDateField.setCustomValidity('Choose today or a future date.');
    } else {
      bookingDateField.setCustomValidity('');
    }
  });
}

if (bookingCopyButton instanceof HTMLButtonElement) {
  bookingCopyButton.addEventListener('click', async () => {
    if (!latestBookingDetails) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(latestBookingDetails);
      } else {
        const fallbackText = document.createElement('textarea');
        fallbackText.value = latestBookingDetails;
        fallbackText.setAttribute('readonly', '');
        fallbackText.style.position = 'fixed';
        fallbackText.style.left = '-9999px';
        document.body.append(fallbackText);
        fallbackText.select();
        document.execCommand('copy');
        fallbackText.remove();
      }
      setBookingStatus(`Booking details copied. Email them to ${BOOKING_INBOX_LABEL} if your email client did not open.`, 'success');
    } catch (copyError) {
      setBookingStatus(`Copy failed. Please email ${BOOKING_INBOX_LABEL} directly and include your event details.`, 'error');
    }
  });
}

if (bookingForm && bookingStatus) {
  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideFallbackCopy();

    if (bookingDateField instanceof HTMLInputElement && bookingDateField.value && bookingDateField.value < getTodayDateValue()) {
      bookingDateField.setCustomValidity('Choose today or a future date.');
    }

    if (!bookingForm.checkValidity()) {
      const invalidField = bookingForm.querySelector('input:invalid, select:invalid, textarea:invalid');
      const invalidEmail = invalidField instanceof HTMLInputElement && invalidField.type === 'email';
      const invalidMessage = invalidEmail
        ? 'Please enter a valid email address.'
        : invalidField instanceof HTMLInputElement || invalidField instanceof HTMLSelectElement || invalidField instanceof HTMLTextAreaElement
        ? invalidField.validationMessage
        : 'Please review the highlighted booking field.';

      setBookingStatus(invalidMessage || 'Please review the highlighted booking field.', 'error');
      if (invalidField instanceof HTMLElement) {
        invalidField.focus();
      }
      bookingForm.reportValidity();
      return;
    }

    const fields = getBookingFields(bookingForm);

    if (fields.website) {
      setBookingStatus('Thanks. We will follow up within 24 hours.', 'success');
      bookingForm.reset();
      return;
    }

    const submitButton = bookingForm.querySelector('button[type="submit"]');
    if (submitButton instanceof HTMLButtonElement) {
      submitButton.disabled = true;
    }

    try {
      setBookingStatus('Sending your booking request...', '');
      const response = await fetch(bookingForm.action, {
        method: 'POST',
        body: new FormData(bookingForm),
        headers: { Accept: 'application/json' },
      });
      const result = await response.json().catch(() => ({}));

      if (response.status === 400) {
        setBookingStatus(result.message || 'Please review the booking details and try again.', 'error');
        return;
      }

      if (!response.ok || !result.ok) {
        throw new Error(result.message || 'Direct booking endpoint unavailable.');
      }

      setBookingStatus(result.message || 'Booking Request Sent! Thanks for reaching out. We will follow up within a day.', 'success');
      bookingForm.reset();
    } catch (sendError) {
      openBookingMailto(fields, 'The direct booking handoff is not available right now.');
    } finally {
      if (submitButton instanceof HTMLButtonElement) {
        submitButton.disabled = false;
      }
    }
  });
}
