export class BookingModel {
  BookingId: number = 0;
  CustomerName: string = '';
  CustomerCity: string = '';
  MobileNo: string = '';
  Email: string = '';
  CarId: number = 0;
  BookingDate: string = '';
  Discount: number = 0;
  TotalBillAmount: number = 0;

  constructor() {
    // Set default booking date to today
    this.BookingDate = new Date().toISOString().split('T')[0];
  }
}