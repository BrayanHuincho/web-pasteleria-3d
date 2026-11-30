import type { Category, Product } from '../lib/types';

export const categories: readonly Category[] = ['Tortas', 'Cupcakes', 'Macarons', 'Postres', 'Panadería', 'Galletas'];

const photo = (id: string) => `/p/${id}.webp`;

export const products: readonly Product[] = [
  { id: 'torta-frambuesa', name: 'Torta Frambuesa & Vainilla', category: 'Tortas', price: 95, unit: '12 porciones', image: photo('1565958011703-44f9829ba187'), description: 'Bizcocho de vainilla, mascarpone y frambuesas frescas.', tag: 'La de la casa' },
  { id: 'torta-chocolate', name: 'Torta Chocolate Intenso', category: 'Tortas', price: 110, unit: '12 porciones', image: photo('1578985545062-69928b1d9587'), description: 'Chocolate 70 %, ganache y rosetas de crema de cacao.' },
  { id: 'torta-frutos', name: 'Torta Blanca de Frutos Rojos', category: 'Tortas', price: 120, unit: '15 porciones', image: photo('1535141192574-5d4897c12636'), description: 'Dos pisos de chantilly con fresas, arándanos y frambuesas.', tag: 'Para eventos' },
  { id: 'torta-confetti', name: 'Torta Confetti', category: 'Tortas', price: 98, unit: '12 porciones', image: photo('1464349095431-e9a21285b5f3'), description: 'Capas de colores, buttercream de vainilla y chispas.' },
  { id: 'torta-drip', name: 'Torta Drip Fresa', category: 'Tortas', price: 105, unit: '12 porciones', image: photo('1621303837174-89787a7d4729'), description: 'Bizcocho funfetti con chorreado rosado y cono de helado.' },
  { id: 'torta-milhojas', name: 'Milhojas de Manjar', category: 'Tortas', price: 89, unit: '10 porciones', image: photo('1571115177098-24ec42ed204d'), description: 'Hojaldre crujiente, manjar blanco y crema.', tag: 'Peruanísima' },

  { id: 'cup-vainilla', name: 'Cupcakes de Vainilla', category: 'Cupcakes', price: 36, unit: 'caja x6', image: photo('1519869325930-281384150729'), description: 'Buttercream de vainilla y chispas de colores.' },
  { id: 'cup-menta', name: 'Cupcakes Menta Chip', category: 'Cupcakes', price: 38, unit: 'caja x6', image: photo('1486427944299-d1955d23e34d'), description: 'Crema de menta y base de chocolate.' },
  { id: 'cup-moka', name: 'Cupcakes Moka', category: 'Cupcakes', price: 38, unit: 'caja x6', image: photo('1550617931-e17a7b70dce2'), description: 'Chocolate con frosting de café.' },
  { id: 'cup-cereza', name: 'Cupcakes Cereza', category: 'Cupcakes', price: 36, unit: 'caja x6', image: photo('1599785209707-a456fc1337bb'), description: 'Crema rosada con cereza confitada.' },
  { id: 'cup-unicornio', name: 'Cupcakes Unicornio', category: 'Cupcakes', price: 42, unit: 'caja x6', image: photo('1607478900766-efe13248b125'), description: 'Merengue de colores para cumpleaños.', tag: 'Niños' },
  { id: 'cup-limon', name: 'Cupcakes de Limón', category: 'Cupcakes', price: 36, unit: 'caja x6', image: photo('1576618148400-f54bed99fcfd'), description: 'Bizcocho de limón con merengue tostado.' },

  { id: 'mac-12', name: 'Caja de 12 Macarons', category: 'Macarons', price: 48, unit: '12 unidades', image: photo('1569864358642-9d1684040f43'), description: 'Pistacho, frambuesa, maracuyá, chocolate y vainilla.' },
  { id: 'mac-6', name: 'Torre de Macarons', category: 'Macarons', price: 26, unit: '6 unidades', image: photo('1558326567-98ae2405596b'), description: 'Seis sabores pastel, ideal para regalar.' },

  { id: 'cheesecake', name: 'Cheesecake de Arándanos', category: 'Postres', price: 14, unit: 'porción', image: photo('1533134242443-d4fd215305ad'), description: 'Queso crema horneado y compota de arándanos.' },
  { id: 'brownie', name: 'Brownie Fudge', category: 'Postres', price: 9, unit: 'unidad', image: photo('1606313564200-e75d5e30476c'), description: 'Húmedo por dentro, crocante por fuera.' },
  { id: 'brownie-helado', name: 'Brownie con Helado', category: 'Postres', price: 16, unit: 'porción', image: photo('1624353365286-3f8d62daad51'), description: 'Brownie tibio, helado de vainilla y fudge.' },
  { id: 'panacota', name: 'Panna Cotta de Fresa', category: 'Postres', price: 12, unit: 'vasito', image: photo('1488477181946-6428a0291777'), description: 'Crema de vainilla y fresas maceradas.' },
  { id: 'donas', name: 'Donas Glaseadas', category: 'Postres', price: 24, unit: 'caja x4', image: photo('1551024601-bec78aea704b'), description: 'Chocolate, chispas y glaseado blanco.' },
  { id: 'mini-cup', name: 'Mini Cupcakes de Frambuesa', category: 'Postres', price: 30, unit: 'caja x9', image: photo('1563729784474-d77dbb933a9e'), description: 'Bocados de frambuesa para mesas de postres.' },

  { id: 'croissant', name: 'Croissant de Mantequilla', category: 'Panadería', price: 6, unit: 'unidad', image: photo('1555507036-ab1f4038808a'), description: 'Laminado a mano con mantequilla francesa.' },
  { id: 'masa-madre', name: 'Pan de Masa Madre', category: 'Panadería', price: 18, unit: 'hogaza', image: photo('1509440159596-0249088772ff'), description: 'Fermentación de 24 horas, corteza crujiente.' },

  { id: 'galletas', name: 'Galletas Chocochip', category: 'Galletas', price: 22, unit: 'bolsa x6', image: photo('1499636136210-6f4ee915583e'), description: 'Grandes, suaves al centro y con chocolate belga.', tag: 'Más pedido' },
  { id: 'cup-cacao', name: 'Cupcake Oreo & Menta', category: 'Galletas', price: 7, unit: 'unidad', image: photo('1587668178277-295251f900ce'), description: 'Base de cacao, crema de menta y galleta.' },
];

export const countByCategory = (category: Category) => products.filter((p) => p.category === category).length;
