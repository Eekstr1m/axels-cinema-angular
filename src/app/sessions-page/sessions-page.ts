import { Component, signal, computed } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { DateSelector } from '../components/date-selector/date-selector';
import { Session, SessionsList } from '../components/sessions-list/sessions-list';
import { BookingModal } from '../components/booking-modal/booking-modal';
import { DaySchedule, generateAvailableDates } from '../utils/utils';

@Component({
  selector: 'app-sessions-page',
  imports: [DateSelector, SessionsList, MatProgressSpinnerModule, MatIconModule, BookingModal],
  templateUrl: './sessions-page.html',
  styleUrl: './sessions-page.scss',
})
export class SessionsPage {
  // Generate initial schedule with available dates and sessions
  schedule = signal<DaySchedule[]>(generateAvailableDates());
  selectedDate = signal<string>(this.schedule()[0]?.date || '');
  selectedSession = signal<Session | null>(null);
  isModalOpen = signal(false);

  // Get all dates from schedule
  dates = computed(() => this.schedule().map((d) => d.date));

  // Get sessions for currently selected date
  currentSessions = computed(() => {
    const daySchedule = this.schedule().find((d) => d.date === this.selectedDate());
    return daySchedule?.sessions || [];
  });

  onDateSelect(date: string): void {
    this.selectedDate.set(date);
  }

  onSessionSelected(sessionId: string): void {
    const session = this.currentSessions().find((s) => s.id === sessionId);
    if (session) {
      this.selectedSession.set(session);
      this.isModalOpen.set(true);
      console.log('Selected session:', session);
    }
  }

  handleBook(seats: { row: number; number: number }[]): void {
    const session = this.selectedSession();
    if (!session) return;

    // Update the schedule with booked seats
    this.schedule.update((prevSchedule) =>
      prevSchedule.map((daySchedule) => {
        if (daySchedule.date !== this.selectedDate()) return daySchedule;

        // Update the selected session's seats
        return {
          ...daySchedule,
          sessions: daySchedule.sessions.map((s) => {
            if (s.id !== session.id) return s;

            // Mark the selected seats as booked
            return {
              ...s,
              seats: s.seats.map((row) =>
                row.map((seat) => {
                  const isBooked = seats.some(
                    (selectedSeat) =>
                      selectedSeat.row === seat.row && selectedSeat.number === seat.number
                  );
                  return isBooked ? { ...seat, isBooked: true } : seat;
                })
              ),
            };
          }),
        };
      })
    );
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.selectedSession.set(null);
  }
}
