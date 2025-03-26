import { Bus } from '../models/bus.model';

export const BUSES: Bus[] = [
  {
    id: 1,
    name: 'Luxury Express',
    type: 'AC Sleeper',
    source: 'Mumbai',
    destination: 'Pune',
    departureTime: '20:00',
    duration: '3h 30m',
    fare: 800,
    availableSeats: 30
  },
  {
    id: 2,
    name: 'Comfort Cruiser',
    type: 'Semi-Sleeper',
    source: 'Pune',
    destination: 'Mumbai',
    departureTime: '21:30',
    duration: '3h 45m',
    fare: 750,
    availableSeats: 25
  },
  {
    id: 3,
    name: 'City Connector',
    type: 'AC Seater',
    source: 'Delhi',
    destination: 'Mumbai',
    departureTime: '22:00',
    duration: '8h 00m',
    fare: 1200,
    availableSeats: 40
  }
];