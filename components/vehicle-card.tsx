import {
  BadgeDollarSign,
  Calendar,
  Fuel,
  Gauge,
  Mail,
  Palette,
  Settings2,
  type LucideIcon,
  UserRound
} from "lucide-react";
import { registerSaleAction } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatNumber } from "@/lib/format";
import { type Vehicle, vehicleStatusLabels } from "@/lib/domain/vehicle";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const statusVariant = vehicle.status === "available" ? "success" : vehicle.status === "reserved" ? "warning" : "muted";

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <div className="grid min-h-full xl:grid-cols-[240px_minmax(0,1fr)_250px]">
        <div className="relative h-52 xl:h-auto">
          <img
            src={vehicle.imageUrl}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge variant={statusVariant}>{vehicleStatusLabels[vehicle.status]}</Badge>
          </div>
        </div>
        <CardContent className="grid gap-5 p-5">
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  {vehicle.brand} {vehicle.model}
                </h2>
                <div className="mt-2 flex flex-wrap gap-2 text-sm text-muted-foreground">
                  <Spec icon={Calendar} label={String(vehicle.year)} />
                  <Spec icon={Gauge} label={`${formatNumber(vehicle.kilometers)} km`} />
                  <Spec icon={Fuel} label={vehicle.fuelType} />
                  <Spec icon={Settings2} label={vehicle.transmission} />
                  <Spec icon={Palette} label={vehicle.color} />
                </div>
              </div>
            </div>
            {vehicle.notes ? <p className="mt-4 text-sm leading-6 text-muted-foreground">{vehicle.notes}</p> : null}
          </div>

          <Separator />

          <div className="grid gap-3 sm:grid-cols-3">
            <PriceBox label="Costo de compra" value={formatCurrency(vehicle.acquisitionCost)} />
            <PriceBox label="Utilidad esperada" value={formatCurrency(vehicle.expectedProfit)} />
            <PriceBox label="Margen aplicado" value={`${(vehicle.marginRate * 100).toFixed(0)}%`} />
          </div>

          {vehicle.status !== "sold" ? (
            <form action={registerSaleAction} className="grid gap-4 rounded-md border bg-muted/30 p-4">
              <input type="hidden" name="vehicleId" value={vehicle.id} />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <BadgeDollarSign className="h-4 w-4 text-primary" aria-hidden="true" />
                  Venta rápida
                </div>
                <Badge variant="outline" className="bg-background">Precio editable</Badge>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor={`buyerName-${vehicle.id}`} className="inline-flex items-center gap-2">
                    <UserRound className="h-4 w-4" aria-hidden="true" />
                    Comprador
                  </Label>
                  <Input id={`buyerName-${vehicle.id}`} name="buyerName" placeholder="Nombre" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor={`buyerEmail-${vehicle.id}`} className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email
                  </Label>
                  <Input id={`buyerEmail-${vehicle.id}`} name="buyerEmail" type="email" placeholder="correo@email.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor={`salePrice-${vehicle.id}`}>Precio USD</Label>
                  <Input
                    id={`salePrice-${vehicle.id}`}
                    name="salePrice"
                    inputMode="decimal"
                    defaultValue={vehicle.listPrice}
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full sm:w-fit">
                <BadgeDollarSign aria-hidden="true" />
                Confirmar venta
              </Button>
            </form>
          ) : null}
        </CardContent>

        <aside className="border-t bg-muted/30 p-5 xl:border-l xl:border-t-0">
          <div className="sticky top-24 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Precio publicado</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">{formatCurrency(vehicle.listPrice)}</p>
            </div>
            <Separator />
            <PriceLine label="Compra" value={formatCurrency(vehicle.acquisitionCost)} />
            <PriceLine label="Ganancia" value={formatCurrency(vehicle.expectedProfit)} />
            <PriceLine label="Estado" value={vehicleStatusLabels[vehicle.status]} />
          </div>
        </aside>
      </div>
    </Card>
  );
}

function Spec({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2 py-1">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}

function PriceBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-background px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function PriceLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
