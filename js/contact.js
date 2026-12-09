/* Contact page: front-end only enquiry form (wire to Netlify Forms or an API later) */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
    document.getElementById('enquiry-success').hidden = false;
    form.hidden = true;
    document.getElementById('enquiry-success').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
