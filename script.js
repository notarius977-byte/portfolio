'use strict';

const menuButton = document.querySelector('.menu-toggle');
const menu = document.getElementById('asosiy-menyu');
const mobile = window.matchMedia('(width < 36rem)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.hidden = mobile.matches && !open;
}

function syncMenu() {
  if (mobile.matches && menu.contains(document.activeElement)) {
    menuButton.hidden = false;
    menuButton.focus();
  } else if (!mobile.matches && document.activeElement === menuButton) {
    menu.hidden = false;
    menu.querySelector('a').focus();
  }
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

menuButton.closest('nav').addEventListener('keydown', event => {
  if (event.key !== 'Escape' || menuButton.getAttribute('aria-expanded') !== 'true') return;
  event.preventDefault();
  menuButton.focus();
  setMenu(false);
});

menu.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobile.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(link.hash.slice(1));
  if (!section) return;
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  setMenu(false);
  // Keep native fragment navigation and browser Back/Forward. CSS supplies smooth scrolling.
});

mobile.addEventListener('change', syncMenu);
syncMenu();

const form = document.getElementById('boglanish-formasi');
const statusMessage = document.getElementById('forma-natijasi');
form.addEventListener('input', () => { statusMessage.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  statusMessage.textContent = 'Rahmat! Bu sinov formasi, xabar yuborilmadi.';
});
form.hidden = false;
