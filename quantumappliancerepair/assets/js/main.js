/**
 * Quantum Appliance Repair — Shared Interactive Script
 * Handles accessible dropdown navigation, mobile drawer, FAQ accordion,
 * and client-side service/contact form validation.
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Mobile Navigation Drawer & Sub-Accordions
     -------------------------------------------------------------------------- */
  const menuBtn = document.querySelector('[data-mobile-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.classList.toggle('is-open', !expanded);
    });
  }

  document.querySelectorAll('[data-mobile-accordion]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-mobile-accordion');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('is-open', !expanded);
    });
  });

  /* --------------------------------------------------------------------------
     2. Desktop Dropdown Keyboard & Click Accessibility
     -------------------------------------------------------------------------- */
  const navItems = document.querySelectorAll('.nav-item[data-dropdown]');

  function closeAllDropdowns(exceptItem) {
    navItems.forEach(function (item) {
      if (item !== exceptItem) {
        item.classList.remove('is-open');
        const trigger = item.querySelector('button.nav-link');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  navItems.forEach(function (item) {
    const trigger = item.querySelector('button.nav-link');
    if (!trigger) return;

    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      const isOpen = item.classList.contains('is-open');
      closeAllDropdowns(item);
      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item[data-dropdown]')) {
      closeAllDropdowns(null);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllDropdowns(null);
      if (menuBtn && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
        menuBtn.focus();
      }
    }
  });

  /* --------------------------------------------------------------------------
     3. FAQ Accordion
     -------------------------------------------------------------------------- */
  document.querySelectorAll('[data-faq-trigger]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.classList.toggle('is-open', !isExpanded);
      const icon = trigger.querySelector('.faq-icon');
      if (icon) icon.textContent = isExpanded ? '+' : '−';
    });
  });

  /* --------------------------------------------------------------------------
     4. Service Request / Contact Form Validation (Honest Static Handling)
     -------------------------------------------------------------------------- */
  const forms = document.querySelectorAll('form[data-service-form]');

  function setFieldError(fieldName, form, message) {
    const input = form.querySelector('[name="' + fieldName + '"]');
    if (!input) return;
    const wrapper = input.closest('.form-field');
    const errorEl = wrapper ? wrapper.querySelector('.field-error') : null;
    if (wrapper) {
      wrapper.classList.toggle('has-error', Boolean(message));
    }
    if (errorEl) {
      errorEl.textContent = message || '';
    }
  }

  function validateForm(form) {
    let valid = true;
    const data = new FormData(form);

    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const email = String(data.get('email') || '').trim();
    const applianceType = String(data.get('appliance_type') || '').trim();
    const applianceBrand = String(data.get('appliance_brand') || '').trim();
    const modelNumber = String(data.get('model_number') || '').trim();
    const serviceLocation = String(data.get('service_location') || '').trim();
    const problemDescription = String(data.get('problem_description') || '').trim();

    if (name.length < 2) {
      setFieldError('name', form, 'Enter your full name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError('name', form, '');
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFieldError('phone', form, 'Enter a valid 10-digit telephone number.');
      valid = false;
    } else {
      setFieldError('phone', form, '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      setFieldError('email', form, 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError('email', form, '');
    }

    if (!applianceType) {
      setFieldError('appliance_type', form, 'Select the appliance type.');
      valid = false;
    } else {
      setFieldError('appliance_type', form, '');
    }

    if (applianceBrand.length < 2) {
      setFieldError('appliance_brand', form, 'Enter the appliance brand (e.g., Sub-Zero, Bosch, LG).');
      valid = false;
    } else {
      setFieldError('appliance_brand', form, '');
    }

    if (modelNumber.length < 2) {
      setFieldError('model_number', form, 'Enter the model number or "Unknown" if label is inaccessible.');
      valid = false;
    } else {
      setFieldError('model_number', form, '');
    }

    if (!serviceLocation) {
      setFieldError('service_location', form, 'Select or enter your Los Angeles area.');
      valid = false;
    } else {
      setFieldError('service_location', form, '');
    }

    if (problemDescription.length < 10) {
      setFieldError('problem_description', form, 'Describe the symptom in at least 10 characters.');
      valid = false;
    } else {
      setFieldError('problem_description', form, '');
    }

    return {
      valid: valid,
      values: {
        name: name,
        phone: phone,
        email: email,
        applianceType: applianceType,
        applianceBrand: applianceBrand,
        modelNumber: modelNumber,
        serviceLocation: serviceLocation,
        problemDescription: problemDescription
      }
    };
  }

  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const result = validateForm(form);
      const statusBox = form.querySelector('[data-form-status]');

      if (!result.valid) {
        const firstInvalid = form.querySelector('.has-error input, .has-error select, .has-error textarea');
        if (firstInvalid) firstInvalid.focus();
        if (statusBox) statusBox.classList.remove('is-visible');
        return;
      }

      const v = result.values;
      const summaryText = [
        'QUANTUM APPLIANCE REPAIR — SERVICE REQUEST SUMMARY',
        'Name: ' + v.name,
        'Phone: ' + v.phone,
        'Email: ' + v.email,
        'Appliance Type: ' + v.applianceType,
        'Brand: ' + v.applianceBrand,
        'Model Number: ' + v.modelNumber,
        'Los Angeles Area: ' + v.serviceLocation,
        'Problem Description: ' + v.problemDescription
      ].join('\n');

      if (statusBox) {
        const pre = statusBox.querySelector('.form-summary-pre');
        const copyBtn = statusBox.querySelector('[data-copy-summary]');
        if (pre) pre.textContent = summaryText;
        statusBox.classList.add('is-visible');
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        if (copyBtn) {
          copyBtn.onclick = function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(summaryText).then(function () {
                copyBtn.textContent = 'Summary Copied';
                setTimeout(function () {
                  copyBtn.textContent = 'Copy Request Summary';
                }, 2500);
              });
            }
          };
        }
      }
    });
  });
})();
