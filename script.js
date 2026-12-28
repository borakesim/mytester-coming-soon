(function () {
  var root = document.documentElement;
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem('mytester-theme');
  } catch (e) {}

  var prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initialTheme);

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('mytester-theme', next);
      } catch (e) {}
    });
  }

  // Language switcher
  var langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.addEventListener('change', function () {
      var target = langSelect.value;
      if (target) window.location.href = target;
    });
  }

  // Role chips
  var roleInput = document.getElementById('waitlist-role');
  var roleChips = document.querySelectorAll('.role-chip');
  roleChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      roleChips.forEach(function (c) {
        c.setAttribute('data-active', 'false');
      });
      chip.setAttribute('data-active', 'true');
      if (roleInput) {
        roleInput.value = chip.getAttribute('data-role') || 'developer';
      }
    });
  });

  // Waitlist form
  // Tip: Set data-endpoint="https://formspree.io/f/YOUR_ID" on <form id="waitlist-form">
  // to send early-access signups directly to your email or backend.
  var form = document.getElementById('waitlist-form');
  var successBox = document.getElementById('waitlist-success');
  if (form && successBox) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = form.querySelector('input[type="email"]');
      var submitBtn = form.querySelector('button[type="submit"]');
      var email = emailInput ? emailInput.value.trim() : '';
      var role = roleInput ? roleInput.value : 'developer';
      if (!email) return;

      var endpoint = form.getAttribute('data-endpoint') || '';
      var showSuccess = function () {
        try {
          var list = JSON.parse(localStorage.getItem('mytester-waitlist') || '[]');
          list.push({ email: email, role: role, ts: new Date().toISOString() });
          localStorage.setItem('mytester-waitlist', JSON.stringify(list));
        } catch (err) {}
        successBox.classList.add('show');
        if (emailInput) emailInput.value = '';
        if (submitBtn) {
          submitBtn.disabled = false;
        }
      };

      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        var payload = JSON.stringify({
          email: email,
          role: role,
          lang: document.documentElement.lang || 'en',
          source: 'coming-soon',
        });
        var isAppsScript = endpoint.indexOf('script.google.com') !== -1;
        fetch(endpoint, {
          method: 'POST',
          mode: isAppsScript ? 'no-cors' : 'cors',
          headers: isAppsScript
            ? { 'Content-Type': 'text/plain;charset=utf-8' }
            : { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: payload,
        })
          .then(showSuccess)
          .catch(showSuccess);
      } else {
        showSuccess();
      }
    });
  }
})();
