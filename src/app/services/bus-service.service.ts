import { Injectable } from '@angular/core';
import { Bus } from '../models/bus.model';
import { BUSES } from '../data/bus-data';

@Injectable({
  providedIn: 'root'
})
export class BusService {
  constructor() {}

  // Search buses based on source, destination, and date
  searchBuses(source: string, destination: string, date: Date): Bus[] {
    console.log('Service search params:', { source, destination, date });
    
    const results = BUSES.filter(bus => 
      bus.source === source && 
      bus.destination === destination
    );

    console.log('Service search results:', results);
    return results;
  }

  // New method to get a bus by its ID
  getBusById(id: number): Bus | undefined {
    console.log('Searching for bus with ID:', id);
    
    const bus = BUSES.find(b => b.id === id);
    
    console.log('Found bus:', bus);
    return bus;
  }
}