export interface Bus {
    id: number;
    name: string;
    type: string;
    source: string;
    destination: string;
    departureTime: string;
    duration: string;
    fare: number;
    availableSeats: number;
  }
  
  export interface Seat {
    number: string;
    isBooked: boolean;
    price: number;
  }
  
  export interface Passenger {
    name: string;
    age: number;
    gender: 'Male' | 'Female' | 'Other';
    contactNumber: string;
  }
  
  export interface Ticket {
    id: string;
    bus: Bus;
    seats: Seat[];
    passengers: Passenger[];
    totalFare: number;
  }