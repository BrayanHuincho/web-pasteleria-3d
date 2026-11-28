import { business } from '../config/business';
import { DAY_LONG, dayKey, formatHour } from './format';


const { openDays, openHour, closeHour, leadHours, maxDaysAhead } = business.schedule;

export const OPEN_HOUR = openHour;
export const CLOSE_HOUR = closeHour;
export const MAX_DAYS_AHEAD = maxDaysAhead;

export const startOfDay = (date: Date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const addDays = (date: Date, days: number) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const daysBetween = (from: Date, to: Date) =>
  Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / 864e5);


export const firstAvailableHour = (day: Date, now = new Date()) => {
  if (dayKey(day) !== dayKey(now)) return openHour + leadHours;
  const earliest = now.getHours() + leadHours + (now.getMinutes() > 0 ? 1 : 0);
  return Math.max(openHour + leadHours, earliest);
};

export const isDeliveryDay = (day: Date, now = new Date()) => {
  const ahead = daysBetween(now, day);
  return ahead >= 0 && ahead <= maxDaysAhead && openDays.includes(day.getDay()) && firstAvailableHour(day, now) <= closeHour;
};

export const isClosedWeekday = (day: Date) => !openDays.includes(day.getDay());

export const firstDeliveryDay = (now = new Date()) => {
  for (let i = 0; i <= maxDaysAhead; i++) {
    const day = addDays(startOfDay(now), i);
    if (isDeliveryDay(day, now)) return day;
  }
  return null;
};


export const describeSchedule = () => {
  const first = DAY_LONG[openDays[0]];
  const last = DAY_LONG[openDays[openDays.length - 1]];
  const days = openDays.length === 7 ? 'Todos los días' : `${first[0].toUpperCase()}${first.slice(1)} a ${last}`;
  return `${days}, ${formatHour(openHour)} a ${formatHour(closeHour)}`;
};

export const closedDaysLabel = () => {
  const closed = [0, 1, 2, 3, 4, 5, 6].filter((d) => !openDays.includes(d)).map((d) => DAY_LONG[d]);
  return closed.length ? `${closed.join(' y ')} cerrado` : '';
};
