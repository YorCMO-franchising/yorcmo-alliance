(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Forms are switched off in draft mode
  document.querySelectorAll('form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.form-done');
      if (msg) msg.classList.add('show');
    });
  });

  // Dialogs
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = document.getElementById(b.getAttribute('data-open'));
      if (!d) return;
      var who = b.getAttribute('data-who');
      var target = d.querySelector('[data-who-target]');
      if (target) target.textContent = who || 'a founding member';
      if (d.showModal) d.showModal();
      else d.setAttribute('open', '');
    });
  });
  document.querySelectorAll('dialog .x, [data-close]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = b.closest('dialog');
      if (d) d.close();
    });
  });

  // Apply 2-step flow & ?ref=<slug> auto-population
  var applyFlow = document.querySelector('[data-apply-flow]');
  if (applyFlow) {
    var tabs = [].slice.call(applyFlow.querySelectorAll('[data-step-tab]'));
    var panels = [].slice.call(applyFlow.querySelectorAll('[data-step-panel]'));

    function showStep(stepNum) {
      var s = String(stepNum);
      tabs.forEach(function (t) {
        var active = t.getAttribute('data-step-tab') === s;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-step-panel') !== s;
      });
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        showStep(t.getAttribute('data-step-tab'));
      });
    });

    applyFlow.querySelectorAll('[data-go-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        showStep(b.getAttribute('data-go-step'));
        applyFlow.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    var refInput = document.getElementById('a-referrer');
    var needIntro = document.getElementById('a-need-intro');
    var refBanner = applyFlow.querySelector('[data-ref-banner]');

    if (needIntro && refInput) {
      needIntro.addEventListener('change', function () {
        if (needIntro.checked) {
          refInput.value = '';
          refInput.disabled = true;
        } else {
          refInput.disabled = false;
        }
      });
    }

    var params = new URLSearchParams(window.location.search);
    var refSlug = (params.get('ref') || '').trim().toLowerCase();
    if (refSlug && refInput) {
      var matchedName = '';
      if (window.YORCMO_CMOS && window.YORCMO_CMOS[refSlug]) {
        matchedName = window.YORCMO_CMOS[refSlug].nameText;
      } else if (window.YORCMO_CMOS) {
        Object.keys(window.YORCMO_CMOS).forEach(function (k) {
          var item = window.YORCMO_CMOS[k];
          if (!matchedName && item.nameText && item.nameText.toLowerCase() === refSlug) {
            matchedName = item.nameText;
          }
        });
      }
      if (!matchedName) {
        matchedName = refSlug.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      }
      refInput.value = matchedName;
      if (needIntro) needIntro.checked = false;
      if (refBanner) {
        refBanner.textContent = 'Referral detected: ' + matchedName + ' is pre-filled as your referring member.';
        refBanner.hidden = false;
      }
    }
  }

  // Directory live search & filtering
  var grid = document.querySelector('[data-dir]');
  if (grid) {
    var cards = [].slice.call(grid.querySelectorAll('[data-card]'));
    var q = document.querySelector('[data-q]');
    var sels = [].slice.call(document.querySelectorAll('[data-filter]'));
    var count = document.querySelector('[data-count]');
    var empty = grid.querySelector('.empty-state');
    var emptySpec = grid.querySelector('.empty-state-specialist');

    function applyFilters() {
      var term = ((q && q.value) || '').trim().toLowerCase();
      var helpSel = document.querySelector('[data-filter="help"]');
      var isSpecialist = helpSel && helpSel.value === 'deliver';
      var shown = 0;
      cards.forEach(function (c) {
        var ok = true;
        if (term && (c.getAttribute('data-search') || '').toLowerCase().indexOf(term) === -1) {
          ok = false;
        }
        sels.forEach(function (s) {
          var v = s.value;
          if (!v) return;
          var key = s.getAttribute('data-filter');
          var have = (c.getAttribute('data-' + key) || '').split('|').map(function (x) { return x.trim(); });
          if (have.indexOf(v) === -1) ok = false;
        });
        c.hidden = !ok;
        if (ok) shown++;
      });
      if (emptySpec && isSpecialist && shown === 0) {
        emptySpec.hidden = false;
        if (empty) empty.hidden = true;
      } else {
        if (emptySpec) emptySpec.hidden = true;
        if (empty) empty.hidden = shown !== 0;
      }
      if (count) {
        var noun = count.getAttribute('data-noun') || 'professional';
        count.textContent = shown + (shown === 1 ? ' ' + noun : ' ' + noun + 's') + ' shown';
      }
    }

    if (q) q.addEventListener('input', applyFilters);
    sels.forEach(function (s) { s.addEventListener('change', applyFilters); });

    var clear = document.querySelector('[data-clear]');
    if (clear) {
      clear.addEventListener('click', function () {
        if (q) q.value = '';
        sels.forEach(function (s) { s.value = ''; });
        document.querySelectorAll('[data-pick]').forEach(function (p) {
          p.setAttribute('aria-pressed', 'false');
        });
        applyFilters();
      });
    }

    document.querySelectorAll('[data-pick]').forEach(function (p) {
      p.addEventListener('click', function () {
        var on = p.getAttribute('aria-pressed') === 'true';
        document.querySelectorAll('[data-pick]').forEach(function (x) {
          x.setAttribute('aria-pressed', 'false');
        });
        var help = document.querySelector('[data-filter="help"]');
        if (help) help.value = on ? '' : p.getAttribute('data-pick');
        if (!on) p.setAttribute('aria-pressed', 'true');
        applyFilters();
        var dir = document.getElementById('directory');
        if (dir) dir.scrollIntoView({ behavior: 'smooth' });
      });
    });

    var run = document.querySelector('[data-run]');
    if (run) {
      run.addEventListener('click', function () {
        applyFilters();
        var dir = document.getElementById('directory');
        if (dir) dir.scrollIntoView({ behavior: 'smooth' });
      });
    }

    applyFilters();
  }

  // Dynamic Profile page (?id=<slug> or #<slug>, defaults to stacy-kamigaki)
  var profileRoot = document.querySelector('[data-profile-page]');
  if (profileRoot && window.YORCMO_CMOS) {
    function renderProfile() {
      var params = new URLSearchParams(window.location.search);
      var slug = params.get('id') || (window.location.hash ? window.location.hash.slice(1) : '') || 'stacy-kamigaki';
      var p = window.YORCMO_CMOS[slug] || window.YORCMO_CMOS['stacy-kamigaki'];
      if (!p) return;

      document.title = p.nameText + ' | Fractional CMO | yorCMO Alliance Directory';

      function setHTML(sel, val) {
        document.querySelectorAll(sel).forEach(function (el) { el.innerHTML = val; });
      }
      setHTML('[data-p="name"]', p.name);
      setHTML('[data-p="path"]', p.path);
      setHTML('[data-p="city"]', p.city);
      setHTML('[data-p="intro"]', p.intro);
      setHTML('[data-p="about"]', p.about.map(function (para) { return '<p>' + para + '</p>'; }).join(''));
      setHTML('[data-p="industries"]', p.ind.map(function (x) { return '<span class="tag-chip">' + x + '</span>'; }).join(''));
      setHTML('[data-p="specialties"]', p.spec.map(function (x) { return '<span class="tag-chip">' + x + '</span>'; }).join(''));
      setHTML('[data-p="helped"]', p.helped.map(function (item, idx) {
        var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
        return '<li data-num="' + num + '">' + item + '</li>';
      }).join(''));

      document.querySelectorAll('[data-p="photo"]').forEach(function (img) {
        img.src = p.photo;
        img.alt = p.nameText;
      });
      document.querySelectorAll('[data-p="url"]').forEach(function (a) { a.href = p.url; });
      document.querySelectorAll('[data-p="li"]').forEach(function (a) { a.href = p.li; });
      document.querySelectorAll('[data-p-who]').forEach(function (b) {
        b.setAttribute('data-who', p.nameText);
      });

      var ldEl = document.getElementById('profile-jsonld');
      if (ldEl) {
        ldEl.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: p.nameText,
          jobTitle: p.path,
          address: { '@type': 'PostalAddress', addressLocality: p.city },
          memberOf: { '@type': 'Organization', name: 'yorCMO Alliance', url: 'https://yorcmo.com/' },
          sameAs: [p.url, p.li].filter(Boolean)
        }, null, 2);
      }
    }
    renderProfile();
    window.addEventListener('hashchange', renderProfile);
  }
})();
