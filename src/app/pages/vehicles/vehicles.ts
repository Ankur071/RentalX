import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarModel } from '../../model/car';
import { HttpClient } from '@angular/common/http';

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  result?: boolean;
  isSuccess?: boolean;
}

@Component({
  selector: 'app-vehicles',
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles implements OnInit {
  constructor(private http: HttpClient) {}

  vehicles: CarModel[] = [];

  searchText = '';
  formMode: 'create' | 'update' = 'create';
  vehicle: CarModel = this.createEmptyVehicle();
  private editingId: number | null = null;

  onResetSearch() {
    this.searchText = '';
    this.getAllCars();
  }

  onSubmit() {
    debugger;
    if (this.formMode === 'create') {
      const createUrl = 'https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar';
      this.http.post<ApiResponse<CarModel>>(createUrl, this.toApiPayload(this.vehicle)).subscribe({
        next: (res) => {
          debugger;
          const payload = this.unwrap(res);
          const created = this.fromApiPayload(payload) || ({ ...this.vehicle } as CarModel);
          this.vehicles = [created, ...this.vehicles];
          this.onClear();
        },
      });
    } else if (this.formMode === 'update' && this.editingId != null) {
      this.onUpdateCar();
    }
  }

  onSaveCar() {
    debugger;
    const createUrl = 'https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar';
    this.http.post<ApiResponse<CarModel>>(createUrl, this.toApiPayload(this.vehicle)).subscribe({
      next: (res) => {
        debugger;
        const payload = this.unwrap(res);
        const created = this.fromApiPayload(payload) || ({ ...this.vehicle } as CarModel);
        this.vehicles = [created, ...this.vehicles];
        this.onClear();
      },
    });
  }

  onUpdateCar() {
    debugger;
    const updateUrl = 'https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCar';
    // Ensure CarId is set
    if (this.editingId != null) {
      this.vehicle.CarId = this.editingId;
    }
    this.http.put<ApiResponse<CarModel>>(updateUrl, this.toApiPayload(this.vehicle)).subscribe({
      next: (res) => {
        debugger;
        if (res?.result === true || res?.isSuccess === true) {
          alert('Vehicle Updated Success');
          this.getAllCars();
          this.onClear();
        } else {
          alert(res?.message || 'Update failed');
        }
      },
    });
  }

  onDeleteCarById(id: number) {
    debugger;
    if (!id || id <= 0) {
      alert('Invalid CarId to delete');
      return;
    }
    const proceed = confirm('Are you sure you want to delete this vehicle?');
    if (!proceed) return;

    const url = `https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId?carid=${id}`;
    this.http.delete(url, { observe: 'response' }).subscribe({
      next: (resp) => {
        debugger;
        const statusOk = resp.status >= 200 && resp.status < 300;
        const body: any = resp.body;
        const bodyOk = body?.result === true || body?.isSuccess === true;
        if (statusOk || bodyOk) {
          alert('Vehicle Delete Success');
          this.getAllCars();
          if (this.editingId === id) {
            this.onClear();
          }
        } else {
          alert(body?.message || 'Delete failed');
        }
      },
      error: (err) => {
        debugger;
        console.error('Delete error', err);
        const msg = err?.error?.message || err?.message || err?.statusText || 'Network/CORS error';
        alert('Delete failed: ' + msg);
      },
    });
  }

  onEdit(data: CarModel) {
    debugger;
    this.formMode = 'update';
    this.editingId = data.CarId;
    this.vehicle = { ...data } as CarModel;
  }

  onCancelEdit() {
    this.onClear();
  }

  onClear() {
    this.formMode = 'create';
    this.editingId = null;
    this.vehicle = this.createEmptyVehicle();
  }

  private createEmptyVehicle(): CarModel {
    const v = new CarModel();
    v.Year = new Date().getFullYear();
    return v;
  }

  private toApiPayload(v: CarModel) {
    return {
      carId: v.CarId,
      brand: v.Brand,
      model: v.Model,
      year: v.Year,
      color: v.Color,
      dailyRate: v.DailyRate,
      carImage: v.CarImage,
      regNo: v.RegNo,
    };
  }

  private fromApiPayload(res: any): CarModel | null {
    const data = res && res.data ? res.data : res;
    if (!data || typeof data !== 'object') return null;
    const v = new CarModel();
    v.CarId = data.carId ?? data.CarId ?? v.CarId;
    v.Brand = data.brand ?? data.Brand ?? v.Brand;
    v.Model = data.model ?? data.Model ?? v.Model;
    v.Year = data.year ?? data.Year ?? v.Year;
    v.Color = data.color ?? data.Color ?? v.Color;
    v.DailyRate = data.dailyRate ?? data.DailyRate ?? v.DailyRate;
    v.CarImage = data.carImage ?? data.CarImage ?? v.CarImage;
    v.RegNo = data.regNo ?? data.RegNo ?? v.RegNo;
    return v;
  }

  ngOnInit(): void {
    this.getAllCars();
  }

  private unwrap<T>(res: ApiResponse<T> | T): T {
    return res && (res as ApiResponse<T>).data !== undefined
      ? ((res as ApiResponse<T>).data as T)
      : (res as T);
  }

  getAllCars() {
    debugger;
    const url = 'https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars';
    this.http.get<ApiResponse<any[]>>(url).subscribe({
      next: (res) => {
        debugger;
        const list = this.unwrap(res) || [];
        const mapped = (list as any[])
          .map((item) => this.fromApiPayload(item))
          .filter((v): v is CarModel => !!v);
        this.vehicles = mapped;
      },
    });
  }
}
 