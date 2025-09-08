// Available interview slots dummy data
export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  duration: number; // in minutes
}

export interface DateSlot {
  date: string; // YYYY-MM-DD format
  dayName: string;
  times: TimeSlot[];
}

// Generate dates for the next 2 weeks
const generateAvailableDates = (): DateSlot[] => {
  const dates: DateSlot[] = [];
  const today = new Date();
  
  for (let i = 1; i <= 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    // Skip weekends for this demo
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    
    const dateStr = date.toISOString().split('T')[0];
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    
    // Generate time slots for each day
    const times: TimeSlot[] = [
      { id: `${dateStr}-09`, time: '09:00 AM', available: true, duration: 60 },
      { id: `${dateStr}-10`, time: '10:00 AM', available: Math.random() > 0.3, duration: 60 },
      { id: `${dateStr}-11`, time: '11:00 AM', available: true, duration: 60 },
      { id: `${dateStr}-14`, time: '02:00 PM', available: Math.random() > 0.4, duration: 60 },
      { id: `${dateStr}-15`, time: '03:00 PM', available: true, duration: 60 },
      { id: `${dateStr}-16`, time: '04:00 PM', available: Math.random() > 0.2, duration: 60 },
    ];
    
    dates.push({
      date: dateStr,
      dayName,
      times
    });
  }
  
  return dates;
};

export const availableSlots: DateSlot[] = generateAvailableDates();

// Sample specific dates for consistent demo
export const demoSlots: DateSlot[] = [
  {
    date: '2025-09-09',
    dayName: 'Monday',
    times: [
      { id: '2025-09-09-09', time: '09:00 AM', available: true, duration: 60 },
      { id: '2025-09-09-10', time: '10:00 AM', available: false, duration: 60 },
      { id: '2025-09-09-11', time: '11:00 AM', available: true, duration: 60 },
      { id: '2025-09-09-14', time: '02:00 PM', available: true, duration: 60 },
      { id: '2025-09-09-15', time: '03:00 PM', available: false, duration: 60 },
      { id: '2025-09-09-16', time: '04:00 PM', available: true, duration: 60 },
    ]
  },
  {
    date: '2025-09-10',
    dayName: 'Tuesday',
    times: [
      { id: '2025-09-10-09', time: '09:00 AM', available: false, duration: 60 },
      { id: '2025-09-10-10', time: '10:00 AM', available: true, duration: 60 },
      { id: '2025-09-10-11', time: '11:00 AM', available: true, duration: 60 },
      { id: '2025-09-10-14', time: '02:00 PM', available: true, duration: 60 },
      { id: '2025-09-10-15', time: '03:00 PM', available: true, duration: 60 },
      { id: '2025-09-10-16', time: '04:00 PM', available: false, duration: 60 },
    ]
  },
  {
    date: '2025-09-11',
    dayName: 'Wednesday',
    times: [
      { id: '2025-09-11-09', time: '09:00 AM', available: true, duration: 60 },
      { id: '2025-09-11-10', time: '10:00 AM', available: true, duration: 60 },
      { id: '2025-09-11-11', time: '11:00 AM', available: false, duration: 60 },
      { id: '2025-09-11-14', time: '02:00 PM', available: true, duration: 60 },
      { id: '2025-09-11-15', time: '03:00 PM', available: true, duration: 60 },
      { id: '2025-09-11-16', time: '04:00 PM', available: true, duration: 60 },
    ]
  }
];

// Timezone data
export const timezones = [
  { code: 'IST', name: 'Indian Standard Time', offset: '+05:30' },
  { code: 'PST', name: 'Pacific Standard Time', offset: '-08:00' },
  { code: 'EST', name: 'Eastern Standard Time', offset: '-05:00' },
  { code: 'GMT', name: 'Greenwich Mean Time', offset: '+00:00' },
  { code: 'JST', name: 'Japan Standard Time', offset: '+09:00' },
];