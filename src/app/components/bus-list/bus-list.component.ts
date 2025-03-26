import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Bus } from '../../models/bus.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bus-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bus-list-container">
      <h2>Available Buses</h2>
      <div *ngIf="buses.length === 0" class="no-buses">
        No buses found for selected route.
      </div>
      <div *ngFor="let bus of buses" class="bus-card">
        <div class="bus-details">
          <h3>{{ bus.name }}</h3>
          <p>{{ bus.type }} | {{ bus.source }} to {{ bus.destination }}</p>
          <div class="bus-info">
            <span>Departure: {{ bus.departureTime }}</span>
            <span>Duration: {{ bus.duration }}</span>
            <span>Available Seats: {{ bus.availableSeats }}</span>
            <span>Fare: ₹{{ bus.fare }}</span>
          </div>
        </div>
        <button (click)="selectBus(bus)">Select Bus</button>
      </div>
    </div>
  `,
  styles: [
    `
      .bus-list-container {
        max-width: 800px;
        margin: 0 auto;
      }
      .bus-card {
        border: 1px solid #ddd;
        padding: 15px;
        margin-bottom: 10px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    `,
  ],
})
export class BusListComponent implements OnInit {
  @Input() buses: Bus[] = [];

  constructor(private router: Router) {}

  ngOnInit() {}

  selectBus(bus: Bus) {
    // Navigate to seat selection with selected bus
    this.router.navigate(['/seat-selection'], {
      queryParams: { busId: bus.id },
    });
  }
}
