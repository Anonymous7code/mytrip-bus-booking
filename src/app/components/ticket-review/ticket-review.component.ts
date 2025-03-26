import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { Bus, Passenger, Seat } from '../../models/bus.model';
import { BusService } from '../../services/bus-service.service';

@Component({
  selector: 'app-ticket-review',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ticket-review">
      <h2>Ticket Review</h2>
      <div class="bus-details">
        <h3>Bus Details</h3>
        <p>{{ bus?.name }} | {{ bus?.type }}</p>
        <p>{{ bus?.source }} to {{ bus?.destination }}</p>
        <p>Departure: {{ bus?.departureTime }}</p>
      </div>

      <div class="seat-details">
        <h3>Selected Seats</h3>
        <ul>
          <li *ngFor="let seat of selectedSeats">
            {{ seat.number }} - ₹{{ seat.price }}
          </li>
        </ul>
        <p>Total Fare: ₹{{ calculateTotalFare() }}</p>
      </div>

      <div class="passenger-details">
        <h3>Passenger Information</h3>
        <div *ngFor="let passenger of passengers; let i = index">
          <p>Passenger {{ i + 1 }}:</p>
          <p>Name: {{ passenger.name }}</p>
          <p>Age: {{ passenger.age }}</p>
          <p>Gender: {{ passenger.gender }}</p>
        </div>
      </div>

      <button (click)="confirmBooking()">Confirm Booking</button>
    </div>
  `
})
export class TicketReviewComponent implements OnInit {
  bus: Bus | undefined;
  selectedSeats: Seat[] = [];
  passengers: Passenger[] = [];

  constructor(
    private route: ActivatedRoute,
    private busService: BusService,
    private router: Router
  ) {}

  ngOnInit() {
    const busId = Number(this.route.snapshot.queryParams['busId']);
    const seatsParam = this.route.snapshot.queryParams['seats'];
    const passengersParam = this.route.snapshot.queryParams['passengers'];

    this.bus = this.busService.getBusById(busId);
    this.selectedSeats = JSON.parse(seatsParam || '[]');
    this.passengers = JSON.parse(passengersParam || '[]');
  }

  calculateTotalFare() {
    return this.selectedSeats.reduce((total, seat) => total + seat.price, 0);
  }

  confirmBooking() {
    // Navigate to ticket view with booking details
    this.router.navigate(['/ticket-view'], {
      queryParams: {
        busId: this.bus?.id,
        passengers: JSON.stringify(this.passengers),
        seats: JSON.stringify(this.selectedSeats)
      }
    });
  }
}