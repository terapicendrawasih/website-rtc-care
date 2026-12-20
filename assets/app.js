(function () {
  'use strict';
  var C = window.RTC_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Toast ---------- */
  var ICONS = {
    "check-circle": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><path d=\"M21.801 10A10 10 0 1 1 17 3.335\" /> <path d=\"m9 11 3 3L22 4\" /></svg>",
    "alert-circle": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\" /> <line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /> <line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" /></svg>",
    "info": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" /></svg>",
    "alert-triangle": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-5 h-5\" aria-hidden=\"true\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" /></svg>",
    "x": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"w-4 h-4\" aria-hidden=\"true\"><path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" /></svg>"
  };
  var TOAST = {
    success: ['bg-status-success-bg text-status-success-text', 'check-circle'],
    error: ['bg-status-error-bg text-status-error-text', 'alert-circle'],
    info: ['bg-status-info-bg text-status-info-text', 'info'],
    warning: ['bg-status-pending-bg text-status-pending-text', 'alert-triangle']
  };
  function showToast(message, type) {
    var box = $('#toast-container'); if (!box) return;
    var s = TOAST[type] || TOAST.info;
    var t = document.createElement('div');
    t.className = 'pointer-events-auto rounded-xl p-4 shadow-[0_8px_24px_rgba(19,78,74,0.10)] flex items-start gap-2 ' + s[0];
    t.setAttribute('role', type === 'error' ? 'alert' : 'status');
    var i = document.createElement('span'); i.innerHTML = ICONS[s[1]]; i.className = 'shrink-0';
    var p = document.createElement('p'); p.className = 'text-body-sm font-label'; p.textContent = message;
    var x = document.createElement('button'); x.type = 'button'; x.className = 'ml-auto shrink-0 rounded-sm'; x.setAttribute('aria-label', 'Tutup notifikasi');
    x.innerHTML = ICONS.x;
    x.addEventListener('click', function () { t.remove(); });
    t.append(i, p, x); box.appendChild(t);
    setTimeout(function () { t.remove(); }, 6000);
  }

  /* ---------- Config -> DOM ---------- */
  function waDigits() { return String(C.waNumber || '').replace(/\D/g, ''); }
  function waLink(text) {
    var n = waDigits(); if (!n) return '';
    return 'https://wa.me/' + n + '?text=' + encodeURIComponent(text || C.waSapaan || '');
  }
  function applyConfig() {
    $$('[data-cfg]').forEach(function (el) {
      var v = C[el.getAttribute('data-cfg')];
      if (v) { el.textContent = v; }
      else { var g = el.closest('[data-cfg-group]') || el; g.hidden = true; }
    });
    $$('[data-wa]').forEach(function (a) {
      var l = waLink();
      if (l) a.href = l;
      else { a.addEventListener('click', function (e) { e.preventDefault(); showToast('Nomor WhatsApp belum diatur. Silakan gunakan formulir janji temu.', 'warning'); }); }
    });
    $$('[data-map]').forEach(function (a) { if (C.mapUrl) a.href = C.mapUrl; else a.hidden = true; });
    $$('[data-portal]').forEach(function (a) { if (C.portalUrl) a.href = C.portalUrl; else a.hidden = true; });
    var bad = Object.keys(C).filter(function (k) { return String(C[k]).indexOf('[ISI') > -1; });
    if (bad.length) console.warn('RTC CARE: konfigurasi belum lengkap ->', bad.join(', '));
  }

  /* ---------- Marquee ---------- */
  function initMarquee() {
    var m = $('#hero-marquee'), b = $('#marquee-toggle'), l = $('#marquee-label');
    if (!m || !b) return;
    b.addEventListener('click', function () {
      var paused = m.classList.toggle('marquee-paused');
      b.setAttribute('aria-pressed', String(paused));
      if (l) l.textContent = paused ? 'Putar Foto' : 'Jeda Foto';
    });
  }

  /* ---------- Drawer mobile ---------- */
  function initDrawer() {
    var d = $('#mobile-drawer'), open = $('#mobile-menu-open'); if (!d || !open) return;
    function show() { d.removeAttribute('hidden'); open.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; var c = $('#mobile-menu-close'); if (c) c.focus(); }
    function hide() { d.setAttribute('hidden', ''); open.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; open.focus(); }
    open.setAttribute('aria-expanded', 'false');
    open.addEventListener('click', show);
    ['mobile-menu-close', 'mobile-drawer-backdrop'].forEach(function (id) { var e = document.getElementById(id); if (e) e.addEventListener('click', hide); });
    $$('.mobile-nav-link').forEach(function (a) { a.addEventListener('click', function () { d.setAttribute('hidden', ''); document.body.style.overflow = ''; }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !d.hasAttribute('hidden')) hide(); });
  }

  /* ---------- Filter galeri ---------- */
  function initGallery() {
    var tabs = $$('.gallery-tab');
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-gallery-filter');
        tabs.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-pressed', String(on));
          b.classList.toggle('bg-primary', on); b.classList.toggle('text-on-primary', on);
          b.classList.toggle('bg-surface', !on); b.classList.toggle('border', !on);
          b.classList.toggle('border-border-subtle', !on); b.classList.toggle('text-text-primary', !on);
        });
        $$('.gallery-item').forEach(function (it) {
          if (f === 'all' || it.getAttribute('data-category') === f) it.removeAttribute('hidden'); else it.setAttribute('hidden', '');
        });
      });
    });
  }

  /* ---------- Form janji temu ---------- */
  function setErr(id, field, bad) {
    var e = document.getElementById(id); if (e) e.hidden = !bad;
    if (field) { if (bad) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid'); }
  }
  function initForm() {
    var form = $('#appointment-form'); if (!form) return;
    var btn = $('#submit-btn'), busy = false, lastSent = 0;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var parent = $('#field-parent'), wa = $('#field-wa'), priv = $('#field-privacy');
      var okParent = parent.value.trim().length >= 2;
      var okWa = wa.value.replace(/\D/g, '').length >= 9;
      var okPriv = priv.checked;
      setErr('err-parent', parent, !okParent); setErr('err-wa', wa, !okWa); setErr('err-privacy', null, !okPriv);
      if (!(okParent && okWa && okPriv)) { showToast('Mohon lengkapi data yang bertanda merah.', 'error'); return; }
      if ($('#field-website').value) { form.reset(); return; }           // honeypot: bot
      if (Date.now() - lastSent < 30000) { showToast('Mohon tunggu sebentar sebelum mengirim lagi.', 'warning'); return; }
      if (!C.gasUrl) { showToast('Formulir belum terhubung ke server. Silakan hubungi kami via WhatsApp.', 'error'); return; }

      var payload = {
        parent: parent.value.trim(), wa: wa.value.trim(),
        category: $('#field-category').value, child: ($('#field-child').value || '').trim(), age: ($('#field-age').value || '').trim(),
        need: $('#field-need').value, message: ($('#field-message').value || '').trim(),
        privacy: true, website: ''
      };
      busy = true; var label = btn.innerHTML; btn.disabled = true; btn.textContent = 'Mengirim...';
      var ctl = new AbortController(); var timer = setTimeout(function () { ctl.abort(); }, 20000);
      fetch(C.gasUrl, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'janjiTemu', data: payload }), signal: ctl.signal
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (!res || !res.success) throw new Error((res && res.message) || 'Gagal mengirim');
        lastSent = Date.now(); form.reset();
        showToast('Terima kasih! Permintaan Anda sudah kami terima. Admin akan menghubungi Anda via WhatsApp.', 'success');
      }).catch(function () {
        showToast('Pengiriman gagal. Periksa koneksi Anda atau hubungi kami langsung via WhatsApp.', 'error');
      }).finally(function () {
        clearTimeout(timer); busy = false; btn.disabled = false; btn.innerHTML = label;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyConfig(); initMarquee(); initDrawer(); initGallery(); initForm();
  });
  window.showToast = showToast;
})();
