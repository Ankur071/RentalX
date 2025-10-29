import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookingService } from '../../services/booking-service';
import { BookingModel } from '../../model/booking';
import { CarModel } from '../../model/car';

@Component({
  selector: 'app-booking',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking implements OnInit {
  
  bookingForm: FormGroup;
  bookings: BookingModel[] = [];
  cars: CarModel[] = [];
  searchText = '';

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService
  ) {
    this.bookingForm = this.fb.group({
      CustomerName: ['', Validators.required],
      CustomerCity: ['', Validators.required],
      MobileNo: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      CarId: [0, [Validators.required, Validators.min(1)]],
      BookingDate: [new Date().toISOString().split('T')[0], Validators.required],
      TotalBillAmount: [0, [Validators.required, Validators.min(0)]],
      Discount: [0, Validators.min(0)],
      BookingId: [0]
    });
  }

  ngOnInit(): void {
    this.getAllBookings();
    this.getAllCars();
  }

  onResetSearch() {
    this.searchText = '';
    this.getAllBookings();
  }

  onSaveBooking() {
    if (this.bookingForm.invalid) {
      alert('Please fill all required fields');
      return;
    }

    const bookingData = this.bookingForm.value;
    this.bookingService.saveBooking(bookingData).subscribe({
      next: (res: any) => {
        alert('Booking created successfully');
        this.getAllBookings();
        this.onClear();
      },
      error: (err) => {
        console.error('Create booking error', err);
        alert('Failed to create booking: ' + (err?.error?.message || err?.message || 'Unknown error'));
      }
    });
  }

  onClear() {
    this.bookingForm.reset({
      CustomerName: '',
      CustomerCity: '',
      MobileNo: '',
      Email: '',
      CarId: 0,
      BookingDate: new Date().toISOString().split('T')[0],
      TotalBillAmount: 0,
      Discount: 0,
      BookingId: 0
    });
  }

  getAllBookings() {
    this.bookingService.getAllBookings().subscribe({
      next: (res: any) => {
        this.bookings = res.data || res || [];
      },
      error: (err) => {
        console.error('Get bookings error', err);
        this.bookings = [];
      }
    });
  }

  getAllCars() {
    this.bookingService.getAllCars().subscribe({
      next: (res: any) => {
        this.cars = res.data || res || [];
      },
      error: (err) => {
        console.error('Get cars error', err);
        this.cars = [];
      }
    });
  }

  getCarName(carId: number): string {
    const car = this.cars.find(c => c.CarId === carId);
    return car ? `${car.Brand} ${car.Model}` : `Car ID: ${carId}`;
  }
}
