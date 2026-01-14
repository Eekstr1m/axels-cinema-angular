import { Component, signal } from '@angular/core';
import { email, form, FormField, maxLength, minLength, required } from '@angular/forms/signals';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

interface PaymentFormData {
  fullName: string;
  email: string;
  phone: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

@Component({
  selector: 'app-payment',
  imports: [FormField, MatInputModule, MatFormFieldModule, MatIconModule, MatButtonModule],
  templateUrl: './payment.html',
  styleUrl: './payment.scss',
})
export class Payment {
  paymentModel = signal<PaymentFormData>({
    fullName: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  paymentForm = form(this.paymentModel, (schemaPath) => {
    required(schemaPath.fullName, { message: 'Full Name is required' });
    minLength(schemaPath.fullName, 2, { message: 'Full Name must be at least 2 characters long' });

    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Enter a valid email address' });

    required(schemaPath.phone, { message: 'Phone Number is required' });

    required(schemaPath.cardNumber, { message: 'Card Number is required' });
    minLength(schemaPath.cardNumber, 16, { message: 'Card Number must be at least 16 digits' });

    required(schemaPath.expiryDate, { message: 'Expiry Date is required' });

    required(schemaPath.cvv, { message: 'CVV is required' });
    minLength(schemaPath.cvv, 3, { message: 'CVV must be at least 3 digits' });
    maxLength(schemaPath.cvv, 4, { message: 'CVV must be at most 4 digits' });
  });

  onSubmit(event: Event) {
    event.preventDefault();

    const credentials = this.paymentModel();
    console.log('Payment Data:', credentials);
  }
}
