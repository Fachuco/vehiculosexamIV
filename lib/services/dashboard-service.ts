import { type Sale, type Vehicle } from "@/lib/domain/vehicle";

export type DashboardStats = {
  totalVehicles: number;
  availableVehicles: number;
  reservedVehicles: number;
  soldVehicles: number;
  inventoryInvestment: number;
  expectedRevenue: number;
  expectedProfit: number;
  realizedRevenue: number;
  realizedProfit: number;
  averageMarginRate: number;
};

export function buildDashboardStats(vehicles: Vehicle[], sales: Sale[]): DashboardStats {
  const activeVehicles = vehicles.filter((vehicle) => vehicle.status !== "sold");
  const inventoryInvestment = sum(activeVehicles.map((vehicle) => vehicle.acquisitionCost));
  const expectedRevenue = sum(activeVehicles.map((vehicle) => vehicle.listPrice));
  const expectedProfit = sum(activeVehicles.map((vehicle) => vehicle.expectedProfit));
  const realizedRevenue = sum(sales.map((sale) => sale.salePrice));
  const realizedProfit = sum(sales.map((sale) => sale.profitAmount));

  return {
    totalVehicles: vehicles.length,
    availableVehicles: vehicles.filter((vehicle) => vehicle.status === "available").length,
    reservedVehicles: vehicles.filter((vehicle) => vehicle.status === "reserved").length,
    soldVehicles: vehicles.filter((vehicle) => vehicle.status === "sold").length,
    inventoryInvestment,
    expectedRevenue,
    expectedProfit,
    realizedRevenue,
    realizedProfit,
    averageMarginRate: sales.length ? realizedProfit / sum(sales.map((sale) => sale.acquisitionCost)) : 0.35
  };
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}
