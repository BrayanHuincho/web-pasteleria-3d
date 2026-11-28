import { describe, expect, it } from 'vitest';
import { formatHour, listJoin, money, slugify } from '../src/lib/format';
import { buildOrderMessage } from '../src/lib/whatsapp';

describe('formato', () => {
  it('precios en soles', () => {
    expect(money(95)).toBe('S/ 95');
    expect(money(12.5)).toBe('S/ 12.50');
  });

  it('horas en a. m. / p. m.', () => {
    expect(formatHour(8)).toBe('8:00 a. m.');
    expect(formatHour(12)).toBe('12:00 p. m.');
    expect(formatHour(18)).toBe('6:00 p. m.');
  });

  it('listas en español', () => {
    expect(listJoin(['Yape', 'Plin', 'efectivo'])).toBe('Yape, Plin y efectivo');
    expect(listJoin(['Yape', 'Plin'], 'o')).toBe('Yape o Plin');
  });

  it('identificadores sin tildes ni espacios', () => {
    expect(slugify('12 porciones Lúcuma Frutos rojos')).toBe('12-porciones-lucuma-frutos-rojos');
  });
});

describe('mensaje de WhatsApp', () => {
  const items = [
    { id: 'a', name: 'Torta Chocolate', price: 110, unit: '12 porciones', image: '', qty: 2 },
    { id: 'b', name: 'Brownie', price: 9, unit: 'unidad', image: '', qty: 1 },
  ];

  it('incluye productos, total, entrega y fecha', () => {
    const text = buildOrderMessage(items, 229, {
      customer: 'Ana', delivery: 'Delivery', address: 'Av. Grau, Barranco', date: 'Sáb 28 de nov', time: '10:00 a. m.',
    });
    expect(text).toContain('Soy Ana');
    expect(text).toContain('• 2 x Torta Chocolate (12 porciones) — S/ 220');
    expect(text).toContain('*Total: S/ 229*');
    expect(text).toContain('Entrega: Delivery — Av. Grau, Barranco');
    expect(text).toContain('Fecha: Sáb 28 de nov a las 10:00 a. m.');
    expect(text).not.toContain('Nota:');
  });

  it('en recojo no muestra dirección', () => {
    const text = buildOrderMessage(items, 229, { customer: 'Ana', delivery: 'Recojo en tienda', date: 'x', time: 'y', note: 'Feliz cumple' });
    expect(text).toContain('Entrega: Recojo en tienda');
    expect(text).toContain('Nota: Feliz cumple');
  });
});
