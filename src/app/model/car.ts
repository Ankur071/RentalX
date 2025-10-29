export class CarModel {
  CarId: number;
  Brand: string;
  Model: string;
  Year: number;
  Color: string;
  DailyRate: number;
  CarImage: string;
  RegNo: string;

  constructor() {
    this.CarId = 0;
    this.Brand = '';
    this.Model = '';
    this.Year = 0;
    this.Color = '';
    this.DailyRate = 0;
    this.CarImage = '';
    this.RegNo = '';
  }
}

export interface APIResponse {
  message: string,
  result: true,
  data: {
  carId: 5364,
  brand: string,
  model: string,
  year: 0,
  color: string,
  dailyRate: 0,
  carImage: string,
  regNo: string
  }
}