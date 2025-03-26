import { Routes } from '@angular/router';
import { SearchBusesComponent } from './components/search-buses/search-buses.component';
import { BusListComponent } from './components/bus-list/bus-list.component';
import { SeatSelectionComponent } from './components/seat-selection/seat-selection.component';
import { PassengerInfoComponent } from './components/passenger-info/passenger-info.component';
import { TicketReviewComponent } from './components/ticket-review/ticket-review.component';
import { TicketViewComponent } from './components/ticket-view/ticket-view.component';

export const routes: Routes = [
  { path: '', component: SearchBusesComponent },
  { path: 'bus-list', component: BusListComponent },
  { path: 'seat-selection', component: SeatSelectionComponent },
  { path: 'passenger-info', component: PassengerInfoComponent },
  { path: 'ticket-review', component: TicketReviewComponent },
  { path: 'ticket-view', component: TicketViewComponent }
];