'use strict';

document.addEventListener('DOMContentLoaded', function () {
  var header = document.querySelector('[data-header]');
  var burger = document.querySelector('[data-burger]');

  /* Бургер-меню */
  if (header && burger) {
    burger.addEventListener('click', function () {
      var isOpen = header.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });
  }

  /* Выпадающее меню «Материалы» */
  var dropdown = document.querySelector('[data-dropdown]');
  if (dropdown) {
    var toggle = dropdown.querySelector('.header__dropdown-toggle');
    toggle.addEventListener('click', function () {
      var isOpen = dropdown.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* Фильтр статей по тегам (одиночный выбор) */
  var filters = document.querySelector('.filters__list');
  if (filters) {
    filters.addEventListener('click', function (event) {
      var tag = event.target.closest('.tag');
      if (!tag) return;
      filters.querySelectorAll('.tag').forEach(function (btn) {
        btn.classList.remove('tag--active');
        btn.setAttribute('aria-pressed', 'false');
      });
      tag.classList.add('tag--active');
      tag.setAttribute('aria-pressed', 'true');
    });
  }

  /* Закрытие мобильного меню по клику вне шапки */
  document.addEventListener('click', function (event) {
    if (header && header.classList.contains('is-open') && !header.contains(event.target)) {
      header.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Открыть меню');
    }
  });
});
