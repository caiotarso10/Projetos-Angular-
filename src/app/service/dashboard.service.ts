import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Veiculo, VehicleData } from '../models/car';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  http = inject(HttpClient)

 getVeiculos(): Observable<{ vehicles: Veiculo[] }> {
  return this.http.get<{ vehicles: Veiculo[] }>("http://localhost:3001/vehicles")
 }
 
getVinInfos(vin: string): Observable<VehicleData> {
  return this.http.post<VehicleData>("http://localhost:3001/vehicleData", { vin })
}
}



