// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Pricing monthly/yearly toggle
  var monthlyBtn = document.getElementById('toggle-monthly');
  var yearlyBtn = document.getElementById('toggle-yearly');
  var priceEls = document.querySelectorAll('[data-monthly]');
  function setBilling(mode) {
    priceEls.forEach(function (el) {
      el.textContent = mode === 'yearly' ? el.dataset.yearly : el.dataset.monthly;
    });
    if (monthlyBtn && yearlyBtn) {
      monthlyBtn.classList.toggle('active', mode === 'monthly');
      yearlyBtn.classList.toggle('active', mode === 'yearly');
    }
  }
  if (monthlyBtn && yearlyBtn) {
    monthlyBtn.addEventListener('click', function () { setBilling('monthly'); });
    yearlyBtn.addEventListener('click', function () { setBilling('yearly'); });
  }

  // Contact form demo submit
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var note = document.getElementById('form-note');
      if (btn) { btn.textContent = 'Message sent'; btn.disabled = true; }
      if (note) { note.textContent = "Thanks — we'll get back to you within one business day."; note.style.color = '#0F9D58'; }
    });
  }
});
