import { describe, expect, it } from 'vitest';
import { describeSchedule, firstAvailableHour, firstDeliveryDay, isDeliveryDay } from '../src/lib/schedule';

const at = (d: number, h = 0, m = 0) => new Date(2026, 10, d, h, m);

describe('horarios de entrega (lun–sáb, 8:00–18:00, 2 h de preparación)', () => {
  it('hoy: la hora actual + 2 h, redondeada a la hora siguiente', () => {
    expect(firstAvailableHour(at(27), at(27, 8, 15))).toBe(11);
    expect(firstAvailableHour(at(27), at(27, 9, 0))).toBe(11);
  });

  it('hoy antes de abrir: se entrega desde la apertura + 2 h', () => {
    expect(firstAvailableHour(at(27), at(27, 6, 30))).toBe(10);
  });

  it('otro día: desde las 10:00', () => {
    expect(firstAvailableHour(at(28), at(27, 22, 0))).toBe(10);
  });

  it('de noche ya no se puede pedir para hoy: el primer día es mañana', () => {
    expect(isDeliveryDay(at(27), at(27, 22, 32))).toBe(false);
    expect(firstDeliveryDay(at(27, 22, 32))?.getDate()).toBe(28);
  });

  it('el domingo está cerrado y salta al lunes', () => {
    expect(isDeliveryDay(at(29), at(28, 20, 0))).toBe(false);
    expect(firstDeliveryDay(at(28, 20, 0))?.getDate()).toBe(30);
  });

  it('no se puede elegir un día pasado', () => {
    expect(isDeliveryDay(at(26), at(27, 9))).toBe(false);
  });

  it('describe el horario a partir de la configuración', () => {
    expect(describeSchedule()).toBe('Lunes a sábado, 8:00 a. m. a 6:00 p. m.');
  });
});
