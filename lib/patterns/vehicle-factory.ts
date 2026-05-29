import { vehiclePricingStrategy } from "@/lib/domain/profit-strategy";
import { type Vehicle, type VehicleInput } from "@/lib/domain/vehicle";

const fallbackImage =
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80";

export function createVehicleFromInput(input: VehicleInput): Vehicle {
  const now = new Date().toISOString();
  const pricing = vehiclePricingStrategy.calculate(input.acquisitionCost);

  return {
    id: crypto.randomUUID(),
    brand: normalize(input.brand),
    model: normalize(input.model),
    year: input.year,
    kilometers: input.kilometers,
    fuelType: input.fuelType,
    transmission: input.transmission,
    color: normalize(input.color),
    imageUrl: input.imageUrl?.trim() || fallbackImage,
    acquisitionCost: pricing.acquisitionCost,
    marginRate: pricing.marginRate,
    listPrice: pricing.listPrice,
    expectedProfit: pricing.expectedProfit,
    status: input.status ?? "available",
    notes: input.notes?.trim() ?? "",
    acquiredAt: now,
    createdAt: now,
    updatedAt: now
  };
}

function normalize(value: string) {
  return value.trim().replace(/\s+/g, " ");
}
