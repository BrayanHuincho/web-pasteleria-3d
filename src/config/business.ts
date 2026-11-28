export interface Schedule {

  openDays: number[];
  openHour: number;
  closeHour: number;

  leadHours: number;

  maxDaysAhead: number;
}

const schedule: Schedule = {
  openDays: [1, 2, 3, 4, 5, 6],
  openHour: 8,
  closeHour: 18,
  leadHours: 2,
  maxDaysAhead: 60,
};


export const business = {
  name: 'Nubelia',
  tagline: 'Pastelería artesanal',
  city: 'Barranco, Lima',


  whatsapp: '51999999999',

  schedule,

  delivery: {
    districts: ['Barranco', 'Miraflores', 'San Isidro', 'Surco', 'Chorrillos'],
    payments: ['Yape', 'Plin', 'transferencia', 'efectivo'],
  },

  credits: { by: 'Brayan', href: '#' },
} as const;

export type Business = typeof business;
