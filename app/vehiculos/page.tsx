import Link from "next/link";
import { BadgeDollarSign, CarFront, CheckCircle2, Clock3, PlusCircle, Tag } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PageHeading } from "@/components/page-heading";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getVehicleRepository } from "@/lib/repositories/repository-provider";

export const dynamic = "force-dynamic";

export default async function VehiclesPage() {
  const repository = getVehicleRepository();
  const vehicles = await repository.listVehicles();
  const available = vehicles.filter((vehicle) => vehicle.status === "available").length;
  const reserved = vehicles.filter((vehicle) => vehicle.status === "reserved").length;
  const sold = vehicles.filter((vehicle) => vehicle.status === "sold").length;
  const active = available + reserved;

  return (
    <main>
      <PageHeading
        eyebrow="Inventario"
        title="Vehículos de segunda mano"
        description="Compra, publicación y venta de unidades con precio calculado automáticamente."
        action={
          <Button asChild>
            <Link href="/vehiculos/nuevo">
              <PlusCircle aria-hidden="true" />
              Nuevo vehículo
            </Link>
          </Button>
        }
      />

      <section className="dashboard-grid mb-6 gap-4">
        <MetricCard
          title="Stock activo"
          value={String(active)}
          detail="Unidades listas para venta o reserva"
          icon={CarFront}
          progress={vehicles.length ? (active / vehicles.length) * 100 : 0}
        />
        <MetricCard
          title="Disponibles"
          value={String(available)}
          detail="Publicadas para cerrar operación"
          icon={CheckCircle2}
          tone="cyan"
          progress={active ? (available / active) * 100 : 0}
        />
        <MetricCard
          title="Reservados"
          value={String(reserved)}
          detail="En negociación o validación"
          icon={Clock3}
          tone="accent"
          progress={active ? (reserved / active) * 100 : 0}
        />
        <MetricCard
          title="Vendidos"
          value={String(sold)}
          detail="Operaciones cerradas"
          icon={Tag}
          tone="neutral"
          progress={vehicles.length ? (sold / vehicles.length) * 100 : 0}
        />
      </section>

      <Card className="mb-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-medium">Lista de unidades</h2>
          <p className="mt-1 text-sm text-muted-foreground">{vehicles.length} vehículos registrados</p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/ventas">
            <BadgeDollarSign aria-hidden="true" />
            Ver ventas
          </Link>
        </Button>
      </Card>

      <section className="grid gap-4">
        {vehicles.length ? (
          vehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)
        ) : (
          <div className="rounded-lg border bg-card p-10 text-center text-muted-foreground">
            Todavía no hay vehículos registrados.
          </div>
        )}
      </section>
    </main>
  );
}
