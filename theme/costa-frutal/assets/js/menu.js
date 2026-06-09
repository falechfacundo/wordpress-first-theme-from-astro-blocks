/**
 * Menu: tabs por categoría, búsqueda, modal de producto, add-to-cart.
 */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  ready(function () {
    var grid = document.querySelector('.js-menu-grid');
    var tabs = $$('.js-tab');
    var search = document.querySelector('.js-menu-search');
    var metaTagline = document.querySelector('.js-menu-tagline');
    var metaCount = document.querySelector('.js-menu-count');
    var emptyState = document.querySelector('.js-menu-empty');

    /* ── Grid: tabs & search (front-page only) ── */
    if (grid) {
      var items = $$('.js-menu-item', grid);
      var currentCat = (tabs.find(function (t) { return t.getAttribute('aria-selected') === 'true'; }) || tabs[0] || {}).dataset && (tabs.find(function (t) { return t.getAttribute('aria-selected') === 'true'; }) || tabs[0]).dataset.cat;
      var currentQuery = '';

      function apply() {
        var visible = 0;
        items.forEach(function (it) {
          var matchCat = !currentCat || it.dataset.cat === currentCat;
          var name = (it.dataset.name || '').toLowerCase();
          var desc = (it.dataset.desc || '').toLowerCase();
          var matchQuery = !currentQuery || name.indexOf(currentQuery) !== -1 || desc.indexOf(currentQuery) !== -1;
          var show = matchCat && matchQuery;
          it.hidden = !show;
          if (show) visible++;
        });
        if (metaCount) metaCount.textContent = visible + ' ' + (window.CF_DATA && window.CF_DATA.i18n && window.CF_DATA.i18n.productsLabel || 'productos');
        if (emptyState) emptyState.hidden = visible > 0;
      }

      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
          t.setAttribute('aria-selected', 'true');
          currentCat = t.dataset.cat;
          var tag = t.dataset.tagline;
          if (metaTagline && tag) metaTagline.textContent = tag;
          apply();
        });
      });

      if (search) {
        search.addEventListener('input', function () {
          currentQuery = search.value.trim().toLowerCase();
          apply();
        });
      }
    }

    /* ── Modal: works on EVERY page (front-page grid + single/archive) ── */
    var modal = document.querySelector('.js-product-modal');
    if (modal) {
      var title = modal.querySelector('.js-modal-title');
      var desc = modal.querySelector('.js-modal-desc');
      var thumb = modal.querySelector('.js-modal-thumb');
      var sizeList = modal.querySelector('.js-modal-sizes');
      var sweetList = modal.querySelector('.js-modal-sweeteners');
      var sweetGroup = modal.querySelector('.js-modal-sweet-group');
      var addBtn = modal.querySelector('.js-modal-add');
      var closeEls = $$('.js-modal-close', modal);
      var currentItem = null;

      function open(item) {
        currentItem = item;
        title.textContent = item.dataset.name;
        desc.textContent = item.dataset.desc;
        var emoji = item.dataset.emoji || '🥤';
        var tone = item.dataset.tone || 'lime';
        thumb.className = 'cf-modal__thumb cf-product__thumb--' + tone;
        thumb.textContent = emoji;
        thumb.style.backgroundImage = '';

        sizeList.innerHTML = '';
        try {
          var sizes = JSON.parse(item.dataset.sizes || '[]');
          sizes.forEach(function (s, i) {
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
          var sweets = JSON.parse(item.dataset.sweeteners || '[]');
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

      /* Bind all .js-menu-item elements across the whole page */
      $$('.js-menu-item').forEach(function (it) {
        it.addEventListener('click', function (e) {
          if (e.target.closest('.js-quick-add')) return;
          open(it);
        });
      });

      /* Quick-add: add with first size + first sweetener, no modal */
      $$('.js-quick-add').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var item = btn.closest('.js-menu-item');
          if (!item) return;
          var sizes = JSON.parse(item.dataset.sizes || '[]');
          var sweets = JSON.parse(item.dataset.sweeteners || '[]');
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

      closeEls.forEach(function (el) { el.addEventListener('click', close); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
      });

      if (addBtn) {
        addBtn.addEventListener('click', function () {
          var item = currentItem;
          if (!item) return;
          var sizeInput = modal.querySelector('input[name="cf_size"]:checked');
          var sweetInput = modal.querySelector('input[name="cf_sweet"]:checked');
          var sizeLabel = sizeInput ? sizeInput.closest('.cf-option').querySelector('.cf-option__label').textContent : '';
          var sweetLabel = sweetInput ? sweetInput.closest('.cf-option').querySelector('.cf-option__label').textContent : '';
          var payload = {
            id:    item.dataset.id,
            name:  item.dataset.name,
            emoji: item.dataset.emoji || '🥤',
            tone:  item.dataset.tone || 'lime',
            size:  sizeLabel,
            sweet: sweetLabel,
            url:   item.dataset.url || '',
          };
          if (window.CFCart) {
            window.CFCart.add(payload);
            window.CFCart.toast((window.CF_DATA && window.CF_DATA.i18n && window.CF_DATA.i18n.added) || '¡Agregado!');
          }
          close();
        });
      }
    }
  });
})();
