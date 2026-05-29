import { roundMoney, vehiclePricingStrategy } from "@/lib/domain/profit-strategy";
import { type Sale, type SaleInput, type Vehicle, type VehicleInput } from "@/lib/domain/vehicle";
import { getSupabaseClient } from "@/lib/supabase/client";
import { type VehicleRepository } from "@/lib/repositories/vehicle-repository";

type VehicleRow = {
  id: string;
  brand: string;
  model: string;
  year: number;
  kilometers: number;
  fuel_type: Vehicle["fuelType"];
  transmission: Vehicle["transmission"];
  color: string;
  image_url: string | null;
  acquisition_cost: number;
  margin_rate: number;
  list_price: number;
  expected_profit: number;
  status: Vehicle["status"];
  notes: string | null;
  acquired_at: string;
  created_at: string;
  updated_at: string;
};

type SaleRow = {
  id: string;
  vehicle_id: string;
  vehicle_name: string | null;
  buyer_name: string;
  buyer_email: string | null;
  acquisition_cost: number;
  sale_price: number;
  profit_amount: number;
  margin_rate: number;
  sold_at: string;
};

export class SupabaseVehicleRepository implements VehicleRepository {
  private readonly client = getSupabaseClient();

  async listVehicles(): Promise<Vehicle[]> {
    const { data, error } = await this.client
      .from("used_vehicles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    return (data as VehicleRow[]).map(mapVehicleRow);
  }

  async createVehicle(input: VehicleInput): Promise<Vehicle> {
    const pricing = vehiclePricingStrategy.calculate(input.acquisitionCost);
    const { data, error } = await this.client
      .from("used_vehicles")
      .insert({
        brand: input.brand.trim(),
        model: input.model.trim(),
        year: input.year,
        kilometers: input.kilometers,
        fuel_type: input.fuelType,
        transmission: input.transmission,
        color: input.color.trim(),
        image_url: input.imageUrl?.trim() || null,
        acquisition_cost: pricing.acquisitionCost,
        margin_rate: pricing.marginRate,
        list_price: pricing.listPrice,
        expected_profit: pricing.expectedProfit,
        status: input.status ?? "available",
        notes: input.notes?.trim() || null
      })
      .select("*")
      .single();

    if (error) {
      throw error;
    }

    return mapVehicleRow(data as VehicleRow);
  }

  async listSales(): Promise<Sale[]> {
    const { data, error } = await this.client
      .from("vehicle_sales")
      .select("*")
      .order("sold_at", { ascending: false });

    if (error) {
      throw error;
    }

    return (data as SaleRow[]).map(mapSaleRow);
  }

  async registerSale(input: SaleInput): Promise<Sale> {
    const { data, error } = await this.client
      .rpc("register_vehicle_sale", {
        p_vehicle_id: input.vehicleId,
        p_buyer_name: input.buyerName,
        p_buyer_email: input.buyerEmail || null,
        p_sale_price: input.salePrice
      })
      .single();

    if (error) {
      throw error;
    }

    return mapSaleRow(data as SaleRow);
  }
}

function mapVehicleRow(row: VehicleRow): Vehicle {
  return {
    id: row.id,
    brand: row.brand,
    model: row.model,
    year: row.year,
    kilometers: row.kilometers,
    fuelType: row.fuel_type,
    transmission: row.transmission,
    color: row.color,
    imageUrl:
      row.image_url ||
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    acquisitionCost: Number(row.acquisition_cost),
    marginRate: Number(row.margin_rate),
    listPrice: Number(row.list_price),
    expectedProfit: Number(row.expected_profit),
    status: row.status,
    notes: row.notes ?? "",
    acquiredAt: row.acquired_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapSaleRow(row: SaleRow): Sale {
  return {
    id: row.id,
    vehicleId: row.vehicle_id,
    vehicleName: row.vehicle_name ?? "Vehículo vendido",
    buyerName: row.buyer_name,
    buyerEmail: row.buyer_email ?? "",
    acquisitionCost: Number(row.acquisition_cost),
    salePrice: Number(row.sale_price),
    profitAmount: Number(row.profit_amount),
    marginRate: roundMoney(Number(row.margin_rate)),
    soldAt: row.sold_at
  };
}
