import { cart } from './cart/store';
import type { CartDrawer } from './cart/drawer';
import { gsap } from '../motion/scroll';
import { escapeHtml, qs, qsa } from '../lib/dom';
import { money, slugify } from '../lib/format';
import { cakeBuilder } from '../data/builder';

interface Choice { group: string; value: string; price: number }

export const initCakeBuilder = (drawer: CartDrawer) => {
  const form = qs<HTMLFormElement>('#builder');
  const totals = qsa('[data-builder-total]');
  const summary = qs('#builder-summary');
  const stickyBar = qs('#builder-bar');

  const choices = (): Choice[] =>
    qsa<HTMLInputElement>('input:checked', form).map((input) => ({
      group: input.name,
      value: input.value,
      price: Number(input.dataset.price ?? 0),
    }));

  const pick = (list: Choice[], group: string) => list.filter((c) => c.group === group);
  const sum = (list: Choice[]) => list.reduce((total, c) => total + c.price, 0);

  const row = (label: string, value: string, extra = 0) =>
    `<div><dt>${label}</dt><dd>${escapeHtml(value)}${extra ? ` <small>+${money(extra)}</small>` : ''}</dd></div>`;

  const render = (animate = true) => {
    const list = choices();
    const toppings = pick(list, 'topping');
    const filling = pick(list, 'filling')[0];

    totals.forEach((el) => (el.textContent = money(sum(list))));
    if (animate) gsap.fromTo(totals, { scale: 1.12 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });

    summary.innerHTML =
      row('Tamaño', pick(list, 'size')[0].value) +
      row('Sabor', pick(list, 'flavor')[0].value) +
      row('Relleno', filling.value, filling.price) +
      row('Decoración', toppings.map((t) => t.value).join(', ') || 'Sin decoración', sum(toppings));
  };

  const addToCart = () => {
    const list = choices();
    const size = pick(list, 'size')[0].value;
    const details = list.filter((c) => c.group !== 'size').map((c) => c.value);
    cart.add({
      id: `torta-${slugify(list.map((c) => c.value).join(' '))}`,
      name: `Torta personalizada: ${details.join(', ')}`,
      price: sum(list),
      unit: size,
      image: cakeBuilder.image,
    });
    drawer.open();
  };

  form.addEventListener('change', () => render());
  qsa('[data-builder-add]').forEach((button) => button.addEventListener('click', addToCart));

  new IntersectionObserver(([entry]) => stickyBar.classList.toggle('is-visible', entry.isIntersecting), { threshold: 0.15 }).observe(form);

  render(false);
};
