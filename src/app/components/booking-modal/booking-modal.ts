import { Component, input, output, signal } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Session, Seat } from '../sessions-list/sessions-list';
import { formatDate } from '../../utils/utils';

@Component({
  selector: 'app-booking-modal',
  imports: [MatDialogModule, MatButtonModule, MatIconModule, MatChipsModule],
  templateUrl: './booking-modal.html',
  styleUrl: './booking-modal.scss',
})
export class BookingModal {
  open = input.required<boolean>();
  date = input.required<string>();
  session = input.required<Session | null>();

  close = output<void>();
  book = output<{ row: number; number: number }[]>();

  selectedSeats = signal<{ row: number; number: number }[]>([]);

  handleSeatClick(seat: Seat): void {
    if (seat.isBooked) return;

    const seats = this.selectedSeats();
    const seatIndex = seats.findIndex((s) => s.row === seat.row && s.number === seat.number);

    if (seatIndex > -1) {
      // Deselect seat
      this.selectedSeats.set(seats.filter((_, i) => i !== seatIndex));
    } else {
      // Select seat
      this.selectedSeats.set([...seats, { row: seat.row, number: seat.number }]);
    }
  }

  isSeatSelected(seat: Seat): boolean {
    return this.selectedSeats().some((s) => s.row === seat.row && s.number === seat.number);
  }

  handleClose(): void {
    this.selectedSeats.set([]);
    this.close.emit();
  }

  handleBook(): void {
    const seats = this.selectedSeats();
    if (seats.length > 0) {
      console.log('selectedSeats', seats);
      this.book.emit(seats);
      this.selectedSeats.set([]);
      this.close.emit();
    }
  }

  formatDate = formatDate;
}
