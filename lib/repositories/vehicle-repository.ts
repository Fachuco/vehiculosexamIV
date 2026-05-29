import { type Sale, type SaleInput, type Vehicle, type VehicleInput } from "@/lib/domain/vehicle";

export interface VehicleRepository {
  listVehicles(): Promise<Vehicle[]>;
  createVehicle(input: VehicleInput): Promise<Vehicle>;
  listSales(): Promise<Sale[]>;
  registerSale(input: SaleInput): Promise<Sale>;
}
