(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initNavToggle();
    initCartDrawer();
    initProductForm();
    initQuantityControls();
  });

  function initNavToggle() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.querySelector('[data-nav]');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  function initCartDrawer() {
    var drawer = document.getElementById('cart-drawer');
    if (!drawer) return;

    document.querySelectorAll('[data-cart-open]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        drawer.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    drawer.querySelectorAll('[data-cart-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        drawer.hidden = true;
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) {
        drawer.hidden = true;
        document.body.style.overflow = '';
      }
    });
  }

  function initProductForm() {
    var form = document.querySelector('[data-product-form]');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      var original = btn ? btn.textContent : '';
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Adding...';
      }
      // In a real Shopify theme, this would POST to /cart/add.js
      setTimeout(function () {
        if (btn) {
          btn.textContent = 'Added!';
          setTimeout(function () {
            btn.disabled = false;
            btn.textContent = original;
          }, 1400);
        }
        var drawer = document.getElementById('cart-drawer');
        if (drawer) {
          drawer.hidden = false;
          document.body.style.overflow = 'hidden';
        }
      }, 600);
    });
  }

  function initQuantityControls() {
    document.querySelectorAll('[data-qty-input]').forEach(function (input) {
      var wrap = input.closest('[data-qty]');
      if (!wrap) return;
      wrap.querySelector('[data-qty-minus]').addEventListener('click', function () {
        input.value = Math.max(1, parseInt(input.value, 10) - 1);
      });
      wrap.querySelector('[data-qty-plus]').addEventListener('click', function () {
        input.value = parseInt(input.value, 10) + 1;
      });
    });
  }
})();
