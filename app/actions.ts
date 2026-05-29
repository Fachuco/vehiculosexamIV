"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { type FuelType, type TransmissionType, type VehicleStatus } from "@/lib/domain/vehicle";
import { getVehicleRepository } from "@/lib/repositories/repository-provider";

export async function createVehicleAction(formData: FormData) {
  const repository = getVehicleRepository();

  await repository.createVehicle({
    brand: getRequiredString(formData, "brand"),
    model: getRequiredString(formData, "model"),
    year: getRequiredNumber(formData, "year"),
    kilometers: getRequiredNumber(formData, "kilometers"),
    fuelType: getRequiredString(formData, "fuelType") as FuelType,
    transmission: getRequiredString(formData, "transmission") as TransmissionType,
    color: getRequiredString(formData, "color"),
    imageUrl: getString(formData, "imageUrl"),
    acquisitionCost: getRequiredNumber(formData, "acquisitionCost"),
    status: (getString(formData, "status") || "available") as VehicleStatus,
    notes: getString(formData, "notes")
  });

  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/vehiculos");
  redirect("/vehiculos");
}

export async function registerSaleAction(formData: FormData) {
  const repository = getVehicleRepository();

  await repository.registerSale({
    vehicleId: getRequiredString(formData, "vehicleId"),
    buyerName: getRequiredString(formData, "buyerName"),
    buyerEmail: getString(formData, "buyerEmail"),
    salePrice: getRequiredNumber(formData, "salePrice")
  });

  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/vehiculos");
  revalidatePath("/ventas");
  redirect("/ventas");
}

function getRequiredString(formData: FormData, key: string) {
  const value = getString(formData, key);

  if (!value) {
    throw new Error(`El campo ${key} es obligatorio.`);
  }

  return value;
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function getRequiredNumber(formData: FormData, key: string) {
  const value = getRequiredString(formData, key).replace(",", ".");
  const numberValue = Number(value);

  if (!Number.isFinite(numberValue) || numberValue < 0) {
    throw new Error(`El campo ${key} debe ser un número válido.`);
  }

  return numberValue;
}
