import type { FlavorOption, PricedOption } from '../lib/types';

export const cakeBuilder = {
  sizes: [
    { name: '8 porciones', price: 65 },
    { name: '12 porciones', price: 90 },
    { name: '20 porciones', price: 140 },
  ] satisfies PricedOption[],
  defaultSize: 1,

  flavors: [
    { name: 'Vainilla', swatch: '#f3dca6' },
    { name: 'Chocolate', swatch: '#5a3423' },
    { name: 'Red velvet', swatch: '#a8263b' },
    { name: 'Lúcuma', swatch: '#e9a25b' },
    { name: 'Zanahoria', swatch: '#c98a4b' },
  ] satisfies FlavorOption[],

  fillings: [
    { name: 'Manjar blanco', price: 0 },
    { name: 'Fudge', price: 0 },
    { name: 'Frutos rojos', price: 12 },
    { name: 'Mascarpone', price: 10 },
  ] satisfies PricedOption[],

  toppings: [
    { name: 'Frambuesas', price: 12 },
    { name: 'Macarons', price: 18 },
    { name: 'Chorreado', price: 8 },
    { name: 'Flores comestibles', price: 15 },
    { name: 'Mensaje escrito', price: 0 },
  ] satisfies PricedOption[],

  image: '/p/1535141192574-5d4897c12636.webp',
};
