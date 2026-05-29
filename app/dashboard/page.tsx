import Link from "next/link";
import {
  ArrowUpRight,
  BadgeDollarSign,
  CarFront,
  CircleDollarSign,
  PackageCheck,
  PlusCircle,
  TrendingUp
} from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PageHeading } from "@/components/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/format";
import { vehicleStatusLabels } from "@/lib/domain/vehicle";
import { getVehicleRepository } from "@/lib/repositories/repository-provider";
import { buildDashboardStats } from "@/lib/services/dashboard-service";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const repository = getVehicleRepository();
  const [vehicles, sales] = await Promise.all([repository.listVehicles(), repository.listSales()]);
  const stats = buildDashboardStats(vehicles, sales);
  const activeVehicles = vehicles.filter((vehicle) => vehicle.status !== "sold").slice(0, 5);
  const maxProfit = Math.max(...activeVehicles.map((vehicle) => vehicle.expectedProfit), 1);
  const activeCount = stats.availableVehicles + stats.reservedVehicles;
  const inventoryProgress = stats.totalVehicles ? (activeCount / stats.totalVehicles) * 100 : 0;
  const expectedProfitRate = stats.expectedRevenue ? (stats.expectedProfit / stats.expectedRevenue) * 100 : 0;

  return (
    <main>
      <PageHeading
        eyebrow="Control comercial"
        title="Dashboard de rentabilidad"
        description="Seguimiento del inventario, ventas realizadas y ganancia esperada con una política fija del 35%."
        action={
          <Button asChild>
            <Link href="/vehiculos/nuevo">
              <PlusCircle aria-hidden="true" />
              Registrar compra
            </Link>
          </Button>
        }
      />

      <section className="dashboard-grid gap-4">
        <MetricCard
          title="Vehículos activos"
          value={String(activeCount)}
          detail={`${stats.availableVehicles} disponibles, ${stats.reservedVehicles} reservados`}
          icon={CarFront}
          tone="cyan"
          progress={inventoryProgress}
        />
        <MetricCard
          title="Inversión en stock"
          value={formatCurrency(stats.inventoryInvestment)}
          detail="Costo acumulado de vehículos no vendidos"
          icon={CircleDollarSign}
          tone="neutral"
          progress={Math.min(100, stats.inventoryInvestment / 250)}
        />
        <MetricCard
          title="Valor publicado"
          value={formatCurrency(stats.expectedRevenue)}
          detail="Precio calculado con margen del 35%"
          icon={TrendingUp}
          tone="primary"
          progress={expectedProfitRate}
        />
        <MetricCard
          title="Ganancia realizada"
          value={formatCurrency(stats.realizedProfit)}
          detail={`${stats.soldVehicles} ventas registradas`}
          icon={BadgeDollarSign}
          tone="accent"
          progress={Math.min(100, stats.realizedProfit / 100)}
        />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(360px,0.65fr)]">
        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle>Pipeline de utilidad</CardTitle>
              <CardDescription>Ganancia esperada por cada vehículo activo en inventario.</CardDescription>
            </div>
            <Badge variant="secondary">Margen estándar 35%</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeVehicles.length ? (
              activeVehicles.map((vehicle) => (
                <div key={vehicle.id} className="rounded-md border bg-background p-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium">
                        {vehicle.brand} {vehicle.model}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {vehicleStatusLabels[vehicle.status]} · Compra {formatCurrency(vehicle.acquisitionCost)}
                      </p>
                    </div>
                    <p className="font-semibold text-primary">{formatCurrency(vehicle.expectedProfit)}</p>
                  </div>
                  <Progress value={Math.max(8, (vehicle.expectedProfit / maxProfit) * 100)} className="mt-3" />
                </div>
              ))
            ) : (
              <div className="rounded-md border bg-muted/40 p-6 text-center text-sm text-muted-foreground">
                No hay vehículos activos en inventario.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <PackageCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle>Resumen financiero</CardTitle>
            </div>
            <CardDescription>Lectura rápida para la gerencia de ventas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SummaryLine label="Ganancia esperada en stock" value={formatCurrency(stats.expectedProfit)} />
            <SummaryLine label="Ingresos realizados" value={formatCurrency(stats.realizedRevenue)} />
            <SummaryLine label="Margen promedio real" value={`${(stats.averageMarginRate * 100).toFixed(1)}%`} />
            <Separator />
            <div className="grid grid-cols-3 gap-2">
              <StatusPill label="Disponibles" value={stats.availableVehicles} />
              <StatusPill label="Reservados" value={stats.reservedVehicles} />
              <StatusPill label="Vendidos" value={stats.soldVehicles} />
            </div>
            <div className="rounded-md border bg-muted/40 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">Regla comercial</p>
                <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">$10.000 de compra se publica en $13.500.</p>
            </div>
          </CardContent>
        </Card>
      </section>

    </main>
  );
}

function SummaryLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}

function StatusPill({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border bg-background p-3 text-center">
      <p className="text-lg font-semibold">{value}</p>
      <p className="mt-1 text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}
