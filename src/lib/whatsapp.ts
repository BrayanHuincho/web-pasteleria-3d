import { business } from '../config/business';
import type { CartItem } from './types';
import { money } from './format';

export const whatsappLink = (message: string) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

export interface OrderDetails {
  customer: string;
  delivery: 'Recojo en tienda' | 'Delivery';
  address?: string;
  date: string;
  time: string;
  note?: string;
}

export const buildOrderMessage = (items: readonly CartItem[], total: number, order: OrderDetails) => {
  const lines = items.map((i) => `• ${i.qty} x ${i.name} (${i.unit}) — ${money(i.price * i.qty)}`);
  const delivery = order.delivery === 'Delivery' && order.address ? `Delivery — ${order.address}` : order.delivery;

  return [
    `¡Hola ${business.name}! Soy ${order.customer} y quiero hacer este pedido:`,
    '',
    ...lines,
    '',
    `*Total: ${money(total)}*`,
    `Entrega: ${delivery}`,
    `Fecha: ${order.date} a las ${order.time}`,
    order.note ? `Nota: ${order.note}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
};
