import { Component, input, output } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { formatDate } from '../../utils/utils';

@Component({
  selector: 'app-date-selector',
  imports: [MatChipsModule],
  templateUrl: './date-selector.html',
  styleUrl: './date-selector.scss',
})
export class DateSelector {
  dates = input.required<string[]>();
  selectedDate = input.required<string>();
  dateSelect = output<string>();

  onDateClick(date: string): void {
    this.dateSelect.emit(date);
  }

  formatDate = formatDate;

  isSelected(date: string): boolean {
    return this.selectedDate() === date;
  }
}
