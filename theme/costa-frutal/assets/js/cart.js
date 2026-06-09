/**
 * Cart: estado en localStorage, drawer, mensaje a WhatsApp.
 *
 * API global: window.CFCart = { add, remove, setQty, clear, getItems, open, close, toast, count }
 */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  var STORAGE_KEY = 'cf_cart_v1';
  var data = (window.CF_DATA) || { waNumber: '', waMessage: '', i18n: {} };
  var i18n = data.i18n || {};

  /* --- Estado --- */
  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function save(items) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch (e) {}
  }
  function itemKey(it) {
    return [it.id, it.size || '', it.sweet || ''].join('::');
  }

  /* --- DOM refs --- */
  var drawer, list, totalEl, countEls, fabCart, openBtns, closeBtns, backdrop, sendBtn, toast, toastText;

  function init() {
    drawer    = document.querySelector('.js-cart-drawer');
    list      = document.querySelector('.js-cart-list');
    totalEl   = document.querySelector('.js-cart-total');
    fabCart   = document.querySelector('.cf-fab-cart');
    toast     = document.querySelector('.js-toast');
    toastText = document.querySelector('.js-toast-text');
    countEls  = document.querySelectorAll('.js-cart-count');
    openBtns  = document.querySelectorAll('.js-open-cart');
    closeBtns = drawer ? drawer.querySelectorAll('.js-cart-close, .js-cart-backdrop') : [];

    if (openBtns.length) {
      openBtns.forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); open(); }); });
    }
    if (closeBtns.length) {
      closeBtns.forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); close(); }); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) close();
    });

    var sendEl = document.querySelector('.js-cart-send');
    if (sendEl) sendEl.addEventListener('click', function (e) { e.preventDefault(); sendToWhatsApp(); });

    render();
  }

  function open() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
  }
  function close() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
  }
  function showToast(msg) {
    if (!toast) return;
    if (toastText) toastText.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
  }
  function updateCounters(n) {
    countEls.forEach(function (el) {
      if (n > 0) {
        el.textContent = n;
        el.hidden = false;
      } else {
        el.hidden = true;
        el.textContent = '0';
      }
    });
    if (fabCart) {
      if (n > 0) {
        fabCart.classList.add('is-visible');
        fabCart.hidden = false;
      } else {
        fabCart.classList.remove('is-visible');
        fabCart.hidden = true;
      }
    }
  }

  function render() {
    var items = load();
    var total = items.reduce(function (s, it) { return s + (it.qty || 1); }, 0);
    updateCounters(total);

    if (!list) return;
    if (items.length === 0) {
      list.innerHTML =
        '<div class="cf-drawer__empty">' +
          '<span>🧺</span>' +
          '<p style="margin:0 0 .25rem;font-weight:600;color:var(--cf-text-primary)">' + (i18n.emptyCart || 'Tu pedido está vacío') + '</p>' +
          '<p style="margin:0;font-size:.85rem">' + (i18n.emptyHint || '') + '</p>' +
        '</div>';
      if (totalEl) totalEl.textContent = '—';
      return;
    }

    list.innerHTML = items.map(function (it, idx) {
      var meta = [it.size, it.sweet].filter(Boolean).join(' · ');
      return (
        '<div class="cf-cart-item" data-key="' + itemKey(it) + '">' +
          '<div class="cf-cart-item__thumb cf-product__thumb--' + (it.tone || 'lime') + '">' + (it.emoji || '🥤') + '</div>' +
          '<div class="cf-cart-item__body">' +
            '<h4 class="cf-cart-item__name">' + escapeHTML(it.name) + '</h4>' +
            (meta ? '<p class="cf-cart-item__meta">' + escapeHTML(meta) + '</p>' : '') +
            '<div class="cf-cart-item__qty">' +
              '<button type="button" data-act="dec" aria-label="−">−</button>' +
              '<span>' + (it.qty || 1) + '</span>' +
              '<button type="button" data-act="inc" aria-label="+">+</button>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="cf-cart-item__remove" data-act="remove" aria-label="' + (i18n.remove || 'Quitar') + '">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>' +
          '</button>' +
        '</div>'
      );
    }).join('');

    if (totalEl) totalEl.textContent = total + (total === 1 ? ' ítem' : ' ítems');

    /* Bind actions */
    list.querySelectorAll('.cf-cart-item').forEach(function (row) {
      var key = row.dataset.key;
      row.querySelectorAll('[data-act]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var act = btn.dataset.act;
          if (act === 'inc') setQty(key, getQty(key) + 1);
          else if (act === 'dec') setQty(key, getQty(key) - 1);
          else if (act === 'remove') removeByKey(key);
        });
      });
    });
  }

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function getQty(key) {
    var items = load();
    var it = items.find(function (x) { return itemKey(x) === key; });
    return it ? (it.qty || 1) : 0;
  }

  function setQty(key, qty) {
    var items = load();
    var idx = items.findIndex(function (x) { return itemKey(x) === key; });
    if (idx === -1) return;
    if (qty <= 0) items.splice(idx, 1);
    else items[idx].qty = qty;
    save(items);
    render();
  }
  function removeByKey(key) {
    var items = load().filter(function (x) { return itemKey(x) !== key; });
    save(items);
    render();
  }

  function add(item) {
    var items = load();
    var k = itemKey(item);
    var existing = items.find(function (x) { return itemKey(x) === k; });
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      item.qty = 1;
      items.push(item);
    }
    save(items);
    render();
  }
  function clear() {
    save([]);
    render();
  }

  function buildMessage() {
    var items = load();
    var lines = [];
    lines.push(data.waMessage || 'Hola, quiero hacer un pedido:');
    items.forEach(function (it) {
      var meta = [it.size, it.sweet].filter(Boolean).join(', ');
      var tail = meta ? ' (' + meta + ')' : '';
      lines.push('• ' + (it.qty || 1) + '× ' + it.name + tail);
    });
    var total = items.reduce(function (s, it) { return s + (it.qty || 1); }, 0);
    lines.push('');
    lines.push('Total ítems: ' + total);
    return lines.join('\n');
  }

  function sendToWhatsApp() {
    var items = load();
    if (!items.length) {
      showToast(i18n.emptyCart || 'Tu pedido está vacío');
      return;
    }
    var num = (data.waNumber || '').replace(/\D+/g, '');
    if (!num) {
      showToast('Número de WhatsApp no configurado');
      return;
    }
    var msg = buildMessage();
    var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener');
  }

  /* Expose */
  window.CFCart = {
    add: add,
    remove: removeByKey,
    setQty: setQty,
    clear: clear,
    getItems: load,
    open: open,
    close: close,
    toast: showToast,
    count: function () { return load().reduce(function (s, it) { return s + (it.qty || 1); }, 0); },
  };

  ready(init);
})();
