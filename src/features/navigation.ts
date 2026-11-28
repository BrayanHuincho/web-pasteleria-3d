import { cart } from './cart/store';
import { lockScroll } from '../motion/scroll';
import { qs, qsa } from '../lib/dom';

export const initNavigation = () => {
  const nav = qs('#site-nav');
  const toggle = qs('#menu-toggle');
  const menu = qs('#mobile-menu');

  let solid: boolean | undefined;
  const syncNav = () => {
    const next = scrollY > 30;
    if (next !== solid) nav.classList.toggle('is-solid', (solid = next));
  };
  addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  const setMenu = (open: boolean) => {
    menu.classList.toggle('is-open', open);
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    lockScroll(open);
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  qsa('a', menu).forEach((link) => link.addEventListener('click', () => setMenu(false)));
};

export const initToast = () => {
  const toast = qs('#toast');
  let timer: number | undefined;
  cart.onAdd((item) => {
    toast.textContent = `${item.name} agregado al carrito`;
    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  });
};
