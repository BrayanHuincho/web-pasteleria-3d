export type Category = 'Tortas' | 'Cupcakes' | 'Macarons' | 'Postres' | 'Panadería' | 'Galletas';

export interface Product {
  id: string;
  name: string;
  category: Category;

  price: number;

  unit: string;
  image: string;
  description: string;
  tag?: string;
}

export type CartProduct = Pick<Product, 'id' | 'name' | 'price' | 'unit' | 'image'>;

export interface CartItem extends CartProduct {
  qty: number;
}

export interface PricedOption {
  name: string;
  price: number;
}

export interface FlavorOption {
  name: string;

  swatch: string;
}
