import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketReviewComponent } from './ticket-review.component';

describe('TicketReviewComponent', () => {
  let component: TicketReviewComponent;
  let fixture: ComponentFixture<TicketReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketReviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
