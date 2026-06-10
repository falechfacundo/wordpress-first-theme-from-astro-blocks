(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  ready(function () {
    /* ── Modal ── */
    var modal = document.querySelector('.js-product-modal');
    if (!modal) return;

    var title = modal.querySelector('.js-modal-title');
    var desc = modal.querySelector('.js-modal-desc');
    var thumb = modal.querySelector('.js-modal-thumb');
    var sizeList = modal.querySelector('.js-modal-sizes');
    var sweetList = modal.querySelector('.js-modal-sweeteners');
    var sweetGroup = modal.querySelector('.js-modal-sweet-group');
    var addBtn = modal.querySelector('.js-modal-add');
    var closeEls = $$('.js-modal-close', modal);
    var currentItem = null;

    /* Helper: open modal with product data */
    function openWithData(d) {
      if (!d) return;
      currentItem = d;
      title.textContent = d.name;
      desc.textContent = d.description || '';
      var emoji = d.emoji || '🥤';
      var tone = d.tone || 'lime';
      thumb.className = 'cf-modal__thumb cf-product__thumb--' + tone;
      thumb.textContent = emoji;
      thumb.style.backgroundImage = '';

      sizeList.innerHTML = '';
      try {
        (d.sizes || []).forEach(function (s, i) {
          var opt = document.createElement('label');
          opt.className = 'cf-option' + (i === 0 ? ' is-active' : '');
          opt.innerHTML = '<input type="radio" name="cf_size" value="' + s.key + '"' + (i === 0 ? ' checked' : '') + '><span class="cf-option__label">' + s.label + '</span>';
          opt.addEventListener('click', function () {
            sizeList.querySelectorAll('.cf-option').forEach(function (o) { o.classList.remove('is-active'); });
            opt.classList.add('is-active');
            opt.querySelector('input').checked = true;
          });
          sizeList.appendChild(opt);
        });
      } catch(e) {}

      try {
        var sweets = d.sweeteners || [];
        if (sweetGroup) {
          if (sweets.length) {
            sweetGroup.style.display = '';
            sweetList.innerHTML = '';
            sweets.forEach(function (s, i) {
              var opt = document.createElement('label');
              opt.className = 'cf-option' + (i === 0 ? ' is-active' : '');
              opt.innerHTML = '<input type="radio" name="cf_sweet" value="' + s.key + '"' + (i === 0 ? ' checked' : '') + '><span class="cf-option__label">' + s.label + '</span>';
              opt.addEventListener('click', function () {
                sweetList.querySelectorAll('.cf-option').forEach(function (o) { o.classList.remove('is-active'); });
                opt.classList.add('is-active');
                opt.querySelector('input').checked = true;
              });
              sweetList.appendChild(opt);
            });
          } else {
            sweetGroup.style.display = 'none';
          }
        }
      } catch(e) {}

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.documentElement.style.overflow = 'hidden';
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.documentElement.style.overflow = '';
      currentItem = null;
    }

    closeEls.forEach(function (el) { el.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        var d = currentItem;
        if (!d) return;
        var sizeInput = modal.querySelector('input[name="cf_size"]:checked');
        var sweetInput = modal.querySelector('input[name="cf_sweet"]:checked');
        var sizeLabel = sizeInput ? sizeInput.closest('.cf-option').querySelector('.cf-option__label').textContent : '';
        var sweetLabel = sweetInput ? sweetInput.closest('.cf-option').querySelector('.cf-option__label').textContent : '';
        var payload = {
          id:    d.id,
          name:  d.name,
          emoji: d.emoji || '🥤',
          tone:  d.tone || 'lime',
          size:  sizeLabel,
          sweet: sweetLabel,
          url:   d.url || '',
        };
        if (window.CFCart) {
          window.CFCart.add(payload);
          window.CFCart.toast((window.CF_DATA && window.CF_DATA.i18n && window.CF_DATA.i18n.added) || '¡Agregado!');
        }
        close();
      });
    }

    /* ── Bind .js-menu-item elements (classic product cards, if present) ── */
    $$('.js-menu-item').forEach(function (it) {
      it.addEventListener('click', function (e) {
        if (e.target.closest('.js-quick-add')) return;
        var d = {
          id:    it.dataset.id,
          name:  it.dataset.name,
          description: it.dataset.desc,
          emoji: it.dataset.emoji || '🥤',
          tone:  it.dataset.tone || 'lime',
          sizes: (function(){ try{return JSON.parse(it.dataset.sizes||'[]')}catch(e){return []} })(),
          sweeteners: (function(){ try{return JSON.parse(it.dataset.sweeteners||'[]')}catch(e){return []} })(),
          url:   it.dataset.url || '',
        };
        openWithData(d);
      });
    });

    $$('.js-quick-add').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var item = btn.closest('.js-menu-item');
        if (!item) return;
        var sizes = (function(){ try{return JSON.parse(item.dataset.sizes||'[]')}catch(e){return []} })();
        var sweets = (function(){ try{return JSON.parse(item.dataset.sweeteners||'[]')}catch(e){return []} })();
        var payload = {
          id:    item.dataset.id,
          name:  item.dataset.name,
          emoji: item.dataset.emoji || '🥤',
          tone:  item.dataset.tone || 'lime',
          size:  sizes.length ? sizes[0].label : '',
          sweet: sweets.length ? sweets[0].label : '',
          url:   item.dataset.url || '',
        };
        if (window.CFCart) {
          window.CFCart.add(payload);
          window.CFCart.toast((window.CF_DATA && window.CF_DATA.i18n && window.CF_DATA.i18n.added) || '¡Agregado!');
        }
      });
    });

    /* ── Bind WooCommerce block products (native WC Products block) ── */
    $$('.wc-block-grid__product').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.closest('.wc-block-grid__product-add-to-cart')) return;
        var match = el.className.match(/post-(\d+)/);
        if (!match) return;
        var productId = match[1];
        var d = window.CF_PRODUCTS && window.CF_PRODUCTS[productId];
        if (d) openWithData(d);
      });
    });
  });
})();
