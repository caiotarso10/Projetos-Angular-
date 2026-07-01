import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { CarTableComponent } from "../../components/car-table/car-table.component";
import { DashboardService } from '../../service/dashboard.service';
import { Veiculo } from '../../models/car';
import { MenuComponent } from '../../components/menu/menu.component';

@Component({
  selector: 'app-dashboard',
  imports: [CardComponent, CarTableComponent, MenuComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  dashboardService = inject(DashboardService)

  veiculos: Veiculo[] = []

  veiculoSelecionado: Veiculo = {
    id: -1,
    connected: 0,
    volumetotal: 0,
    softwareUpdates: 0,
    vehicle: "",
    img: ""
  }

  ngOnInit() {
    this.dashboardService.getVeiculos().subscribe({
      error: () => {},
      next: (resposta) => {
        this.veiculos = resposta.vehicles;
        this.veiculoSelecionado = this.veiculos[0];
      }
    })
  }

  onSelectCar(event: Event) {
    const id = Number((event.target as HTMLSelectElement).value)
    const veiculo = this.veiculos.find((v) => v.id === id)

    if (veiculo) {
      this.veiculoSelecionado = veiculo
    }
  }

  logout(){
    sessionStorage.removeItem("email")
    window.location.href = "/"
  }

}

