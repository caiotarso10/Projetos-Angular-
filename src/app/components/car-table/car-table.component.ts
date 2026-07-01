import { Component, inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardService } from '../../service/dashboard.service';
import { VehicleData } from '../../models/car';

@Component({
  selector: 'app-car-table',
  imports: [FormsModule],
  templateUrl: './car-table.component.html',
  styleUrl: './car-table.component.css'
})
export class CarTableComponent {
  dashboardService = inject(DashboardService)

  vinInput: string = ""
  vehicleData: VehicleData | null = null
  erro: string = ""

  buscarVeiculo() {
    if (!this.vinInput) return

    this.dashboardService.getVinInfos(this.vinInput).subscribe({
      error: () => { this.erro = "VIN não encontrado!" },
      next: (dados) => {
        this.erro = ""
        this.vehicleData = dados
      }
    })
  }
}