import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { SearchBusesComponent } from './components/search-buses/search-buses.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule, SearchBusesComponent],
  template: `
    <div class="app-container">
      <header>
        <h1>MyTrip Bus Booking</h1>
        <nav>
          <button routerLink="/">Search Buses</button>
        </nav>
      </header>

      <main>
        <router-outlet></router-outlet>
      </main>

      <footer>
        <p>&copy; 2024 MyTrip Bus Booking</p>
      </footer>
    </div>
  `,
  styles: [
    `
      .app-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
      }
      header {
        text-align: center;
        margin-bottom: 20px;
      }
      nav {
        display: flex;
        justify-content: center;
        margin-bottom: 20px;
      }
      nav button {
        margin: 0 10px;
        padding: 10px 20px;
      }
    `,
  ],
})
export class AppComponent {
  title = 'MyTrip Bus Booking';
}
