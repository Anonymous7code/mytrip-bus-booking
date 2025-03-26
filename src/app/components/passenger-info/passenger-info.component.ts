import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Passenger, Seat } from '../../models/bus.model';

@Component({
  selector: 'app-passenger-info',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="passenger-form">
      <h2>Passenger Details</h2>
      <div *ngFor="let seat of selectedSeats; let i = index">
        <h3>Details for {{ seat.number }}</h3>
        <div class="form-group">
          <label>Name</label>
          <input 
            [(ngModel)]="passengers[i].name" 
            required 
            placeholder="Enter passenger name"
          >
        </div>
        <div class="form-group">
          <label>Age</label>
          <input 
            type="number" 
            [(ngModel)]="passengers[i].age" 
            required
          >
        </div>
        <div class="form-group">
          <label>Gender</label>
          <select [(ngModel)]="passengers[i].gender">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="form-group">
          <label>Contact Number</label>
          <input 
            type="tel" 
            [(ngModel)]="passengers[i].contactNumber" 
            required
          >
        </div>
      </div>
      <button 
        (click)="proceedToReview()"
        [disabled]="!isFormValid()"
      >
        Continue
      </button>
    </div>
  `
})
export class PassengerInfoComponent implements OnInit {
  selectedSeats: Seat[] = [];
  passengers: Passenger[] = [];
  busId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const seatsParam = this.route.snapshot.queryParams['seats'];
    this.busId = Number(this.route.snapshot.queryParams['busId']);
    
    this.selectedSeats = JSON.parse(seatsParam || '[]');
    
    // Initialize passenger objects for each selected seat
    this.passengers = this.selectedSeats.map(() => ({
      name: '',
      age: 0,
      gender: 'Male',
      contactNumber: ''
    }));
  }

  isFormValid(): boolean {
    return this.passengers.every(passenger => 
      passenger.name && 
      passenger.age > 0 && 
      passenger.contactNumber
    );
  }

  proceedToReview() {
    if (this.isFormValid()) {
      this.router.navigate(['/ticket-review'], {
        queryParams: {
          busId: this.busId,
          passengers: JSON.stringify(this.passengers),
          seats: JSON.stringify(this.selectedSeats)
        }
      });
    }
  }
}