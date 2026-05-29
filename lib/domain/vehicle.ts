export type VehicleStatus = "available" | "reserved" | "sold";

export type FuelType = "Gasolina" | "Diesel" | "Híbrido" | "Eléctrico" | "GNV";

export type TransmissionType = "Manual" | "Automática" | "CVT";

export type Vehicle = {
  id: string;
  brand: string;
  model: string;
  year: number;
  kilometers: number;
  fuelType: FuelType;
  transmission: TransmissionType;
  color: string;
  imageUrl: string;
  acquisitionCost: number;
  marginRate: number;
  listPrice: number;
  expectedProfit: number;
  status: VehicleStatus;
  notes: string;
  acquiredAt: string;
  createdAt: string;
  updatedAt: string;
};

export type VehicleInput = {
  brand: string;
  model: string;
  year: number;
  kilometers: number;
  fuelType: FuelType;
  transmission: TransmissionType;
  color: string;
  imageUrl?: string;
  acquisitionCost: number;
  status?: VehicleStatus;
  notes?: string;
};

export type Sale = {
  id: string;
  vehicleId: string;
  vehicleName: string;
  buyerName: string;
  buyerEmail: string;
  acquisitionCost: number;
  salePrice: number;
  profitAmount: number;
  marginRate: number;
  soldAt: string;
};

export type SaleInput = {
  vehicleId: string;
  buyerName: string;
  buyerEmail: string;
  salePrice: number;
};

export const vehicleStatusLabels: Record<VehicleStatus, string> = {
  available: "Disponible",
  reserved: "Reservado",
  sold: "Vendido"
};
