import { isSupabaseConfigured } from "@/lib/supabase/client";
import { DemoVehicleRepository } from "@/lib/repositories/demo-vehicle-repository";
import { SupabaseVehicleRepository } from "@/lib/repositories/supabase-vehicle-repository";
import { type VehicleRepository } from "@/lib/repositories/vehicle-repository";

export function getVehicleRepository(): VehicleRepository {
  if (isSupabaseConfigured()) {
    return new SupabaseVehicleRepository();
  }

  return new DemoVehicleRepository();
}
