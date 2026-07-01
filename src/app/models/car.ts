export interface Veiculo {
  id: number;
  connected: number;
  volumetotal: number;   
  softwareUpdates: number;
  vehicle: string;
  img: string;
}


export interface VehicleData {
  id: number;
  odometro: number;
  nivelCombustivel: number;
  status: string;
  lat: number;
  long: number;
}