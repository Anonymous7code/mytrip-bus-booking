import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Bus, Passenger, Seat } from '../../models/bus.model';
import { BusService } from '../../services/bus-service.service';

@Component({
  selector: 'app-ticket-view',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ticket-container">
      <h2>Your Bus Ticket</h2>
      <div class="ticket-details">
        <div class="booking-info">
          <h3>Booking Details</h3>
          <p>Booking ID: {{ bookingId }}</p>
          <p>Booking Date: {{ bookingDate | date:'medium' }}</p>
        </div>

        <div class="bus-details">
          <h3>Bus Information</h3>
          <p>{{ bus?.name }} | {{ bus?.type }}</p>
          <p>{{ bus?.source }} to {{ bus?.destination }}</p>
          <p>Departure: {{ bus?.departureTime }}</p>
        </div>

        <div class="passenger-details">
          <h3>Passengers</h3>
          <div *ngFor="let passenger of passengers; let i = index">
            <p>Passenger {{ i + 1 }}:</p>
            <p>Name: {{ passenger.name }}</p>
            <p>Seat: {{ selectedSeats[i]?.number }}</p>
          </div>
        </div>

        <div class="fare-details">
          <h3>Fare Details</h3>
          <p>Total Seats: {{ selectedSeats.length }}</p>
          <p>Total Fare: ₹{{ calculateTotalFare() }}</p>
        </div>
      </div>

      <div class="ticket-actions">
        <button (click)="downloadTicket()">Download Ticket</button>
        <button (click)="printTicket()">Print Ticket</button>
      </div>
    </div>
  `
})
export class TicketViewComponent implements OnInit {
  bus: Bus | undefined;
  selectedSeats: Seat[] = [];
  passengers: Passenger[] = [];
  bookingId: string = '';
  bookingDate: Date = new Date();

  constructor(
    private route: ActivatedRoute,
    private busService: BusService
  ) {}

  ngOnInit() {
    const busId = Number(this.route.snapshot.queryParams['busId']);
    const seatsParam = this.route.snapshot.queryParams['seats'];
    const passengersParam = this.route.snapshot.queryParams['passengers'];

    this.bus = this.busService.getBusById(busId);
    this.selectedSeats = JSON.parse(seatsParam || '[]');
    this.passengers = JSON.parse(passengersParam || '[]');

    this.generateBookingId();
  }

  generateBookingId() {
    // Simple booking ID generation
    this.bookingId = `MYTRIP${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }

  calculateTotalFare() {
    return this.selectedSeats.reduce((total, seat) => total + seat.price, 0);
  }

  downloadTicket() {
    // Placeholder for ticket download functionality
    alert('Ticket Download Functionality');
  }

  printTicket() {
    window.print();
  }
}