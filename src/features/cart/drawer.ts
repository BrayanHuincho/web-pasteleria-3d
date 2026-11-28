import { cart } from './store';
import { lockScroll } from '../../motion/scroll';
import { escapeHtml, qs, qsa, replayClass } from '../../lib/dom';
import { money } from '../../lib/format';
import type { CartItem } from '../../lib/types';

const itemTemplate = (item: CartItem) => `
  <li class="cart-item" data-id="${escapeHtml(item.id)}">
    <img class="cart-item__img" src="${escapeHtml(item.image)}" alt="" width="64" height="64" loading="lazy" decoding="async" />
    <div>
      <h4 class="cart-item__name">${escapeHtml(item.name)}</h4>
      <small class="cart-item__meta">${escapeHtml(item.unit)} · ${money(item.price)}</small>
      <div class="stepper">
        <button type="button" data-action="dec" aria-label="Quitar uno">−</button>
        <span>${item.qty}</span>
        <button type="button" data-action="inc" aria-label="Agregar uno">+</button>
      </div>
    </div>
    <div class="cart-item__price">
      ${money(item.price * item.qty)}
      <button type="button" class="cart-item__remove" data-action="remove">Quitar</button>
    </div>
  </li>`;

export const initCartDrawer = () => {
  const drawer = qs('#cart');
  const list = qs('#cart-items');
  const empty = qs('#cart-empty');
  const subtotal = qs('#cart-subtotal');
  const submit = qs<HTMLButtonElement>('#checkout button[type=submit]');
  const counters = qsa('[data-cart-count]');
  const fab = qs('#cart-fab');
  const fabTotal = qs('#cart-fab-total');

  const setOpen = (open: boolean) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    lockScroll(open);
    if (open) qs<HTMLButtonElement>('.cart__close', drawer).focus({ preventScroll: true });
  };

  let fabQueued = false;
  const updateFab = () => {
    if (fabQueued) return;
    fabQueued = true;
    requestAnimationFrame(() => {
      fabQueued = false;
      const nearEnd = scrollY + innerHeight > document.documentElement.scrollHeight - 140;
      fab.classList.toggle('is-visible', cart.count > 0 && scrollY > innerHeight * 0.6 && !nearEnd);
    });
  };

  cart.subscribe((items) => {
    list.innerHTML = items.map(itemTemplate).join('');
    empty.hidden = items.length > 0;
    submit.disabled = items.length === 0;
    subtotal.textContent = money(cart.total);
    fabTotal.textContent = money(cart.total);
    counters.forEach((el) => (el.textContent = String(cart.count)));
    updateFab();
  });

  cart.onAdd(() => qsa('[data-cart-open]').forEach((el) => replayClass(el, 'is-bumping')));

  list.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button[data-action]');
    const id = button?.closest<HTMLElement>('.cart-item')?.dataset.id;
    if (!button || !id) return;
    const action = button.dataset.action;
    if (action === 'inc') cart.change(id, 1);
    if (action === 'dec') cart.change(id, -1);
    if (action === 'remove') cart.remove(id);
  });

  qsa('[data-cart-open]').forEach((el) => el.addEventListener('click', () => setOpen(true)));
  qsa('[data-cart-close]', drawer).forEach((el) => el.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', (e) => e.key === 'Escape' && drawer.classList.contains('is-open') && setOpen(false));
  addEventListener('scroll', updateFab, { passive: true });

  return { open: () => setOpen(true), close: () => setOpen(false) };
};

export type CartDrawer = ReturnType<typeof initCartDrawer>;
