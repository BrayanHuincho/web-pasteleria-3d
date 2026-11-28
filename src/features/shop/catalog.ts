import { cart } from '../cart/store';
import { gsap } from '../../motion/scroll';
import { prefersReducedMotion, qs, qsa } from '../../lib/dom';
import type { CartProduct } from '../../lib/types';

const readProduct = (card: HTMLElement): CartProduct => {
  const d = card.dataset;
  return { id: d.id!, name: d.name!, price: Number(d.price), unit: d.unit!, image: d.image! };
};

const flyToCart = (card: HTMLElement) => {
  if (prefersReducedMotion()) return;
  const img = qs<HTMLImageElement>('img', card);
  const from = img.getBoundingClientRect();
  const to = qs('[data-cart-open]').getBoundingClientRect();
  const clone = img.cloneNode() as HTMLImageElement;
  clone.className = 'fly-to-cart';
  Object.assign(clone.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
  document.body.append(clone);
  gsap.to(clone, {
    left: to.left + to.width / 2 - 20, top: to.top + to.height / 2 - 20, width: 40, height: 40,
    borderRadius: '50%', opacity: 0.4, duration: 0.8, ease: 'power3.in', onComplete: () => clone.remove(),
  });
};

const initFilters = (cards: HTMLElement[]) => {
  const tabs = qsa<HTMLButtonElement>('.tab');
  const search = qs<HTMLInputElement>('#shop-search');
  const empty = qs('#shop-empty');
  let category = 'Todo';
  let query = '';

  const apply = () => {
    const visible = cards.filter((card) => {
      const match = (category === 'Todo' || card.dataset.category === category) && (!query || card.dataset.search!.includes(query));
      card.hidden = !match;
      return match;
    });
    empty.hidden = visible.length > 0;
    if (!prefersReducedMotion()) {
      gsap.fromTo(visible, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.5, ease: 'expo.out' });
    }
  };

  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
      category = tab.dataset.category!;
      apply();
    }),
  );
  search.addEventListener('input', () => {
    query = search.value.trim().toLowerCase();
    apply();
  });
};

export const initCatalog = () => {
  const cards = qsa('.product');
  initFilters(cards);

  cards.forEach((card) => {
    const product = readProduct(card);
    qs('.product__add', card).addEventListener('click', () => {
      cart.add(product);
      flyToCart(card);
    });
    qs('.product__stepper', card).addEventListener('click', (event) => {
      const action = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-action]')?.dataset.action;
      if (action === 'inc') cart.add(product);
      if (action === 'dec') cart.change(product.id, -1);
    });
  });

  cart.subscribe(() => {
    cards.forEach((card) => {
      const qty = cart.quantityOf(card.dataset.id!);
      card.classList.toggle('is-in-cart', qty > 0);
      qs('.product__qty', card).textContent = String(qty);
    });
  });
};
