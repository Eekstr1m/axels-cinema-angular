import { Seat, Session } from '../components/sessions-list/sessions-list';

export interface DaySchedule {
  date: string;
  sessions: Session[];
}

/**
 * Format date string to readable format
 * @param dateStr - ISO date string (e.g., "2024-07-01")
 * @returns Formatted date string (e.g., "Mon, Jul 1")
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Calculate available (non-booked) seats in a session
 * @param session - Session object with seats
 * @returns Number of available seats
 */
export function calculateAvailableSeats(session: Session): number {
  return session.seats.flat().filter((seat) => !seat.isBooked).length;
}

/**
 * Calculate total number of seats in a session
 * @param session - Session object with seats
 * @returns Total number of seats
 */
export function calculateTotalSeats(session: Session): number {
  return session.seats.flat().length;
}

/**
 * Generate seat layout for a session
 * @param rows - Number of rows (default: 10)
 * @param seatsPerRow - Number of seats per row (default: 10)
 * @param prebookedChance - Probability of seat being pre-booked (default: 0.2)
 * @returns 2D array of seats
 */
export function generateSeats(
  rows: number = 10,
  seatsPerRow: number = 10,
  prebookedChance: number = 0.2
): Seat[][] {
  const seats: Seat[][] = [];

  for (let row = 1; row <= rows; row++) {
    const rowSeats: Seat[] = [];
    for (let number = 1; number <= seatsPerRow; number++) {
      rowSeats.push({
        row,
        number,
        isBooked: Math.random() < prebookedChance,
      });
    }
    seats.push(rowSeats);
  }

  return seats;
}

/**
 * Generate sessions for a specific date
 * @param sessionTimes - Array of session times (default: ['10:00', '13:00', '16:00', '19:00', '22:00'])
 * @returns Array of sessions with generated seats
 */
export function generateSessionsForDate(
  sessionTimes: string[] = ['10:00', '13:00', '16:00', '19:00', '22:00']
): Session[] {
  return sessionTimes.map((time, index) => ({
    id: `session-${index + 1}`,
    time,
    seats: generateSeats(),
  }));
}

/**
 * Generate available dates with sessions
 * @param daysCount - Number of days to generate (default: 7)
 * @returns Array of day schedules with dates and sessions
 */
export function generateAvailableDates(daysCount: number = 7): DaySchedule[] {
  const dates: DaySchedule[] = [];
  const today = new Date();

  for (let i = 0; i < daysCount; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];

    dates.push({
      date: dateStr,
      sessions: generateSessionsForDate(),
    });
  }

  return dates;
}
