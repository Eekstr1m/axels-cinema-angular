import { Component, input, output, computed } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

export interface Seat {
  row: number;
  number: number;
  isBooked: boolean;
}

// Session represents a movie session with its time and seating arrangement
export interface Session {
  id: string;
  time: string;
  seats: Seat[][];
}

@Component({
  selector: 'app-sessions-list',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './sessions-list.html',
  styleUrl: './sessions-list.scss',
})
export class SessionsList {
  sessions = input.required<Session[]>();
  sessionSelect = output<string>();

  onSessionClick(sessionId: string): void {
    this.sessionSelect.emit(sessionId);
  }

  availableSeats = computed(() =>
    this.sessions().map((session) => session.seats.flat().filter((seat) => !seat.isBooked).length)
  );
  totalSeats = computed(() => this.sessions().map((session) => session.seats.flat().length));
}
