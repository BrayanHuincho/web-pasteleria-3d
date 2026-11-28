import {
  CLOSE_HOUR, MAX_DAYS_AHEAD, OPEN_HOUR, addDays, daysBetween, firstAvailableHour,
  firstDeliveryDay, isClosedWeekday, isDeliveryDay, startOfDay,
} from '../../lib/schedule';
import { DAY_SHORT, MONTH_LONG, MONTH_SHORT, dayKey, formatDay, formatHour } from '../../lib/format';
import { qs } from '../../lib/dom';

const relativeDay = (day: Date) => {
  const ahead = daysBetween(new Date(), day);
  const prefix = ahead === 0 ? 'Hoy' : ahead === 1 ? 'Mañana' : DAY_SHORT[day.getDay()];
  return `${prefix} ${day.getDate()} de ${MONTH_SHORT[day.getMonth()]}`;
};

const hourLabel = (h: number) => `${h % 12 || 12}:00 <small>${h < 12 ? 'a. m.' : 'p. m.'}</small>`;

export const initDeliveryPicker = () => {
  const dateField = qs('#pick-date');
  const timeField = qs('#pick-time');
  const calendar = qs('#pick-calendar');
  const hours = qs('#pick-hours');
  const dateInput = qs<HTMLInputElement>('#order-date');
  const timeInput = qs<HTMLInputElement>('#order-time');

  let day: Date | null = null;
  let hour: number | null = null;
  let month = startOfDay(new Date());

  const setPopover = (field: HTMLElement, open: boolean) => {
    field.classList.toggle('is-open', open);
    qs('.picker__trigger', field).setAttribute('aria-expanded', String(open));
    qs('.picker__pop', field).hidden = !open;
  };
  const closeAll = () => [dateField, timeField].forEach((f) => setPopover(f, false));

  const renderCalendar = () => {
    const today = startOfDay(new Date());
    const lastDay = addDays(today, MAX_DAYS_AHEAD);
    const y = month.getFullYear(), m = month.getMonth();
    const offset = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const canPrev = new Date(y, m, 0) >= today;
    const canNext = new Date(y, m + 1, 1) <= lastDay;

    let html = `
      <div class="calendar__head">
        <button type="button" data-month="-1" aria-label="Mes anterior" ${canPrev ? '' : 'disabled'}>‹</button>
        <b>${MONTH_LONG[m]} ${y}</b>
        <button type="button" data-month="1" aria-label="Mes siguiente" ${canNext ? '' : 'disabled'}>›</button>
      </div>
      <div class="calendar__grid">
        ${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d) => `<small>${d}</small>`).join('')}
        ${'<span></span>'.repeat(offset)}`;
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d);
      const classes = [
        day && dayKey(date) === dayKey(day) ? 'is-selected' : '',
        dayKey(date) === dayKey(today) ? 'is-today' : '',
        isClosedWeekday(date) ? 'is-closed' : '',
      ].filter(Boolean).join(' ');
      const label = `${relativeDay(date)}${isClosedWeekday(date) ? ', cerrado' : ''}`;
      html += `<button type="button" class="${classes}" data-day="${dayKey(date)}" aria-label="${label}" ${isDeliveryDay(date) ? '' : 'disabled'}>${d}</button>`;
    }
    calendar.innerHTML = `${html}</div>`;
  };

  const renderHours = () => {
    if (!day) {
      hours.innerHTML = '';
      timeInput.value = '';
      qs('#pick-time-label').textContent = 'Elige la hora';
      return;
    }
    const first = firstAvailableHour(day);
    if (hour === null || hour < first) hour = first <= CLOSE_HOUR ? first : null;

    let html = '';
    for (let h = OPEN_HOUR; h <= CLOSE_HOUR; h++) {
      const selected = h === hour;
      html += `<button type="button" class="hour${selected ? ' is-selected' : ''}" data-hour="${h}" role="option" aria-selected="${selected}" ${h < first ? 'disabled' : ''}>${hourLabel(h)}</button>`;
    }
    const isToday = dayKey(day) === dayKey(new Date());
    html += `<p class="hours__note">${isToday ? 'Hoy' : 'Ese día'} entregamos desde las ${formatHour(first)}: necesitamos tiempo para hornearlo.</p>`;
    hours.innerHTML = html;

    const label = hour !== null ? formatHour(hour) : '';
    timeInput.value = label;
    qs('#pick-time-label').textContent = label || 'Elige la hora';
  };

  const render = () => {
    if (!day || !isDeliveryDay(day)) {
      day = firstDeliveryDay();
      hour = null;
    }
    dateInput.value = day ? formatDay(day) : '';
    qs('#pick-date-label').textContent = day ? relativeDay(day) : 'Sin fechas disponibles';
    renderCalendar();
    renderHours();
  };

  qs('.picker__trigger', dateField).addEventListener('click', () => {
    const open = !dateField.classList.contains('is-open');
    if (open && day) {
      month = new Date(day.getFullYear(), day.getMonth(), 1);
      renderCalendar();
    }
    setPopover(timeField, false);
    setPopover(dateField, open);
  });
  qs('.picker__trigger', timeField).addEventListener('click', () => {
    setPopover(dateField, false);
    setPopover(timeField, !timeField.classList.contains('is-open'));
  });

  calendar.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!button || button.disabled) return;
    if (button.dataset.month) {
      month = new Date(month.getFullYear(), month.getMonth() + Number(button.dataset.month), 1);
      renderCalendar();
      return;
    }
    const [y, m, d] = button.dataset.day!.split('-').map(Number);
    day = new Date(y, m - 1, d);
    hour = null;
    render();
    setPopover(dateField, false);
  });

  hours.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.hour');
    if (!button || button.disabled) return;
    hour = Number(button.dataset.hour);
    renderHours();
    setPopover(timeField, false);
  });

  document.addEventListener('click', (event) => {
    [dateField, timeField].forEach((field) => !field.contains(event.target as Node) && setPopover(field, false));
  });
  addEventListener('keydown', (e) => e.key === 'Escape' && closeAll());

  render();
  setInterval(render, 60_000);
};
