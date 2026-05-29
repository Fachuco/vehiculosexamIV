import { roundMoney } from "@/lib/domain/profit-strategy";
import { type Sale, type SaleInput, type Vehicle, type VehicleInput } from "@/lib/domain/vehicle";
import { createVehicleFromInput } from "@/lib/patterns/vehicle-factory";
import { type VehicleRepository } from "@/lib/repositories/vehicle-repository";

type DemoStore = {
  vehicles: Vehicle[];
  sales: Sale[];
};

declare global {
  // eslint-disable-next-line no-var
  var __usedVehicleDemoStore: DemoStore | undefined;
}

export class DemoVehicleRepository implements VehicleRepository {
  private readonly store = getStore();

  async listVehicles(): Promise<Vehicle[]> {
    return [...this.store.vehicles].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async createVehicle(input: VehicleInput): Promise<Vehicle> {
    const vehicle = createVehicleFromInput(input);
    this.store.vehicles.unshift(vehicle);
    return vehicle;
  }

  async listSales(): Promise<Sale[]> {
    return [...this.store.sales].sort((a, b) => b.soldAt.localeCompare(a.soldAt));
  }

  async registerSale(input: SaleInput): Promise<Sale> {
    const vehicle = this.store.vehicles.find((item) => item.id === input.vehicleId);

    if (!vehicle) {
      throw new Error("Vehículo no encontrado.");
    }

    if (vehicle.status === "sold") {
      throw new Error("Este vehículo ya fue vendido.");
    }

    const profitAmount = roundMoney(input.salePrice - vehicle.acquisitionCost);
    const marginRate = roundMoney(profitAmount / vehicle.acquisitionCost);
    const now = new Date().toISOString();
    const sale: Sale = {
      id: crypto.randomUUID(),
      vehicleId: vehicle.id,
      vehicleName: `${vehicle.brand} ${vehicle.model} ${vehicle.year}`,
      buyerName: input.buyerName,
      buyerEmail: input.buyerEmail,
      acquisitionCost: vehicle.acquisitionCost,
      salePrice: input.salePrice,
      profitAmount,
      marginRate,
      soldAt: now
    };

    vehicle.status = "sold";
    vehicle.updatedAt = now;
    this.store.sales.unshift(sale);

    return sale;
  }
}

function getStore(): DemoStore {
  if (!globalThis.__usedVehicleDemoStore) {
    globalThis.__usedVehicleDemoStore = createSeedStore();
  }

  return globalThis.__usedVehicleDemoStore;
}

function createSeedStore(): DemoStore {
  const vehicles = [
    createVehicleFromInput({
      brand: "Toyota",
      model: "Corolla XEI",
      year: 2019,
      kilometers: 68000,
      fuelType: "Gasolina",
      transmission: "Automática",
      color: "Gris plata",
      acquisitionCost: 10200,
      imageUrl:
        "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
      notes: "Historial de mantenimiento completo y carrocería sin choques estructurales."
    }),
    createVehicleFromInput({
      brand: "Suzuki",
      model: "Vitara GLX",
      year: 2021,
      kilometers: 41500,
      fuelType: "Gasolina",
      transmission: "Manual",
      color: "Blanco",
      acquisitionCost: 14500,
      imageUrl:
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
      notes: "SUV familiar con inspección mecánica aprobada."
    }),
    createVehicleFromInput({
      brand: "Nissan",
      model: "Sentra Advance",
      year: 2020,
      kilometers: 52000,
      fuelType: "Gasolina",
      transmission: "CVT",
      color: "Azul acero",
      acquisitionCost: 11800,
      imageUrl:
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
      notes: "Listo para entrega, llantas nuevas y papeles al día."
    }),
    createVehicleFromInput({
      brand: "Hyundai",
      model: "Tucson GLS",
      year: 2018,
      kilometers: 79000,
      fuelType: "Diesel",
      transmission: "Automática",
      color: "Negro",
      acquisitionCost: 13250,
      status: "reserved",
      imageUrl:
        "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80",
      notes: "Reserva activa hasta completar revisión bancaria."
    })
  ];

  return { vehicles, sales: [] };
}
