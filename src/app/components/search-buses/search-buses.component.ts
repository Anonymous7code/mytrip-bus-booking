import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Bus } from '../../models/bus.model';
import { BusService } from '../../services/bus-service.service';

@Component({
  selector: 'app-search-buses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search-container">
      <h2>Search Buses</h2>

      <div class="form-group">
        <label>Source</label>
        <select
          [(ngModel)]="source"
          (ngModelChange)="logSelectChange('source', $event)"
          class="form-control"
        >
          <option value="">Select Source</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Pune">Pune</option>
          <option value="Delhi">Delhi</option>
        </select>
      </div>

      <div class="form-group">
        <label>Destination</label>
        <select
          [(ngModel)]="destination"
          (ngModelChange)="logSelectChange('destination', $event)"
          class="form-control"
        >
          <option value="">Select Destination</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Pune">Pune</option>
          <option value="Delhi">Delhi</option>
        </select>
      </div>

      <div class="form-group">
        <label>Journey Date</label>
        <input
          type="date"
          [(ngModel)]="journeyDate"
          (ngModelChange)="logSelectChange('date', $event)"
          class="form-control"
        />
      </div>

      <button
        (click)="searchBuses()"
        [disabled]="!isSearchValid()"
        class="btn btn-primary"
      >
        Search Buses
      </button>


      <!-- Search Results -->
      <div *ngIf="buses.length > 0" class="search-results">
        <h3>Available Buses</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Bus Name</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Departure Time</th>
              <th>Fare</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let bus of buses">
              <td>{{ bus.name }}</td>
              <td>{{ bus.source }}</td>
              <td>{{ bus.destination }}</td>
              <td>{{ bus.departureTime }}</td>
              <td>₹{{ bus.fare }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div *ngIf="buses.length === 0 && searchPerformed" class="no-results">
        No buses found for the selected route.
      </div>
    </div>
  `,
  styles: [
    `
      .search-container {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
      }
      .form-group {
        margin-bottom: 15px;
      }
      .debug-info {
        background-color: #f4f4f4;
        padding: 10px;
        margin-top: 20px;
      }
    `,
  ],
})
export class SearchBusesComponent {
  source: string = '';
  destination: string = '';
  journeyDate: Date = new Date();
  buses: Bus[] = [];
  searchPerformed: boolean = false;

  constructor(private busService: BusService) {}

  // Validation method to ensure all fields are selected
  isSearchValid(): boolean {
    return !!this.source && !!this.destination && !!this.journeyDate;
  }

  // Debugging method to log changes
  logSelectChange(field: string, value: any) {
    console.log(`${field} changed to:`, value);
  }

  // Search buses method with error handling
  searchBuses() {
    // Reset previous search
    this.buses = [];
    this.searchPerformed = true;

    console.log('Searching buses with:', {
      source: this.source,
      destination: this.destination,
      date: this.journeyDate,
    });

    // Call service method to search buses
    try {
      this.buses = this.busService.searchBuses(
        this.source,
        this.destination,
        this.journeyDate
      );

      console.log('Search results:', this.buses);
    } catch (error) {
      console.error('Error searching buses:', error);
      // Optionally, show an error message to the user
    }
  }
}
