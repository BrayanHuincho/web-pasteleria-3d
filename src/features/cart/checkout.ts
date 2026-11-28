import { cart } from './store';
import { qs, qsa } from '../../lib/dom';
import { buildOrderMessage, whatsappLink, type OrderDetails } from '../../lib/whatsapp';

export const initCheckout = () => {
  const form = qs<HTMLFormElement>('#checkout');
  const addressField = qs('#address-field');
  const addressInput = qs<HTMLInputElement>('input[name=address]', form);

  qsa<HTMLInputElement>('input[name=delivery]', form).forEach((radio) =>
    radio.addEventListener('change', () => {
      const isDelivery = radio.checked && radio.value === 'Delivery';
      addressField.hidden = !isDelivery;
      addressInput.required = isDelivery;
    }),
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!cart.items.length || !form.reportValidity()) return;

    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const order: OrderDetails = {
      customer: text('customer'),
      delivery: text('delivery') as OrderDetails['delivery'],
      address: text('address'),
      date: text('date'),
      time: text('time'),
      note: text('note'),
    };

    window.open(whatsappLink(buildOrderMessage(cart.items, cart.total, order)), '_blank', 'noopener');
  });
};
