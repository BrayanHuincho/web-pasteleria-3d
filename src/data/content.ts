import { business } from '../config/business';
import { describeSchedule } from '../lib/schedule';
import { listJoin } from '../lib/format';

export const cakeLayers = [
  { name: 'Glaseado de frambuesa', note: 'Frambuesas reducidas, sin colorantes' },
  { name: 'Bizcocho de vainilla', note: 'Vainilla en vaina, horneado al día' },
  { name: 'Crema de mascarpone', note: 'Batida a mano, apenas dulce' },
  { name: 'Bizcocho de vainilla', note: 'Esponjoso y húmedo' },
  { name: 'Mermelada casera', note: 'Frambuesa y un toque de limón' },
  { name: 'Base de bizcocho', note: 'El cimiento de todo' },
];

export const processSteps = [
  { title: 'Eliges y envías', text: 'Arma tu carrito y mándanos el pedido por WhatsApp. Te confirmamos en minutos.', when: 'Hoy' },
  { title: 'Horneamos', text: 'Tu torta se hace el mismo día de la entrega, nunca antes.', when: 'Día de entrega, 6:00' },
  { title: 'La recibes', text: 'Recojo en tienda o delivery en caja refrigerada.', when: 'En tu horario' },
];

const { delivery, schedule } = business;

export const faqs = [
  { q: '¿Con cuánta anticipación debo pedir?', a: `Necesitamos ${schedule.leadHours} horas para preparar tu pedido. Para tortas grandes o personalizadas te recomendamos pedir con un día de anticipación.` },
  { q: '¿Hacen delivery?', a: `Sí, en caja refrigerada a ${listJoin(delivery.districts)}. El costo depende del distrito y te lo confirmamos por WhatsApp.` },
  { q: '¿Cómo pago?', a: `${listJoin(delivery.payments)}. El pedido se confirma con el 50 % de adelanto.` },
  { q: '¿Puedo personalizar una torta?', a: 'Sí. Usa "Arma tu torta" o escríbenos con tu idea y una foto de referencia.' },
];

export const storeInfo = [
  { label: 'Tienda', value: business.city },
  { label: 'Horario', value: describeSchedule() },
  { label: 'Delivery', value: listJoin(delivery.districts) },
  { label: 'Pagos', value: listJoin(delivery.payments, 'o') },
];
