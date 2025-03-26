import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Seat } from '../../models/bus.model';
import { BusService } from '../../services/bus-service.service';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="seat-selection-container">
      <h2>Select Seats for {{ bus?.name }}</h2>
      <div class="seat-grid">
        <div
          *ngFor="let seat of seats"
          class="seat"
          [class.booked]="seat.isBooked"
          [class.selected]="selectedSeats.includes(seat)"
          (click)="toggleSeat(seat)"
        >
          {{ seat.number }}
        </div>
      </div>
      <div class="seat-summary">
        <p>Selected Seats: {{ selectedSeats.length }}</p>
        <p>Total Fare: ₹{{ calculateTotalFare() }}</p>
        <button
          (click)="proceedToPassengerDetails()"
          [disabled]="selectedSeats.length === 0"
        >
          Proceed
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .seat-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
      }
      .seat {
        border: 1px solid green;
        padding: 10px;
        cursor: pointer;
      }
      .seat.booked {
        background-color: red;
        cursor: not-allowed;
      }
      .seat.selected {
        background-color: blue;
        color: white;
      }
    `,
  ],
})
export class SeatSelectionComponent implements OnInit {
  bus: any;
  seats: Seat[] = [];
  selectedSeats: Seat[] = [];

  constructor(
    private route: ActivatedRoute,
    private busService: BusService,
    private router: Router
  ) {}

  ngOnInit() {
    const busId = this.route.snapshot.queryParams['busId'];
    this.bus = this.busService.getBusById(Number(busId));
    this.generateSeats();
  }

  generateSeats() {
    // Generate sample seats
    this.seats = Array.from({ length: 20 }, (_, i) => ({
      number: `Seat ${i + 1}`,
      isBooked: Math.random() < 0.3, // 30% chance of being booked
      price: 500, // Base price
    }));
  }

  toggleSeat(seat: Seat) {
    if (seat.isBooked) return;

    const index = this.selectedSeats.indexOf(seat);
    if (index > -1) {
      this.selectedSeats.splice(index, 1);
    } else {
      this.selectedSeats.push(seat);
    }
  }

  calculateTotalFare() {
    return this.selectedSeats.reduce((total, seat) => total + seat.price, 0);
  }

  proceedToPassengerDetails() {
    this.router.navigate(['/passenger-info'], {
      queryParams: {
        busId: this.bus.id,
        seats: JSON.stringify(this.selectedSeats),
      },
    });
  }
}
