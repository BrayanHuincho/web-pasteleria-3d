import { beforeEach, describe, expect, it, vi } from 'vitest';

const cake = { id: 'torta', name: 'Torta', price: 95, unit: '12 porciones', image: '/t.jpg' };
const brownie = { id: 'brownie', name: 'Brownie', price: 9, unit: 'unidad', image: '/b.jpg' };

const freshCart = async () => {
  vi.resetModules();
  return (await import('../src/features/cart/store')).cart;
};

describe('carrito', () => {
  beforeEach(() => localStorage.clear());

  it('suma unidades del mismo producto y calcula el total', async () => {
    const cart = await freshCart();
    cart.add(cake);
    cart.add(cake);
    cart.add(brownie);
    expect(cart.items).toHaveLength(2);
    expect(cart.count).toBe(3);
    expect(cart.total).toBe(199);
    expect(cart.quantityOf('torta')).toBe(2);
  });

  it('al bajar a cero el producto sale del carrito', async () => {
    const cart = await freshCart();
    cart.add(brownie);
    cart.change('brownie', -1);
    expect(cart.items).toHaveLength(0);
  });

  it('avisa a los suscriptores y solo dispara onAdd al agregar', async () => {
    const cart = await freshCart();
    const onChange = vi.fn();
    const onAdd = vi.fn();
    cart.subscribe(onChange);
    cart.onAdd(onAdd);
    cart.add(cake);
    cart.change('torta', 1);
    expect(onChange).toHaveBeenCalledTimes(3);
    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('se recupera del almacenamiento al recargar', async () => {
    (await freshCart()).add(cake);
    const reloaded = await freshCart();
    expect(reloaded.count).toBe(1);
  });

  it('ignora datos corruptos guardados', async () => {
    localStorage.setItem('nubelia:cart:v1', '{no es json');
    expect((await freshCart()).items).toEqual([]);
  });
});
