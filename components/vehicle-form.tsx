"use client";

import { useMemo, useState } from "react";
import { BadgeDollarSign, Calculator, CarFront, FileText, ImageIcon, type LucideIcon, Save } from "lucide-react";
import { createVehicleAction } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/format";

export function VehicleForm() {
  const [cost, setCost] = useState("10000");
  const pricing = useMemo(() => {
    const acquisitionCost = Number(cost.replace(",", ".")) || 0;
    const profit = acquisitionCost * 0.35;

    return {
      profit,
      listPrice: acquisitionCost + profit
    };
  }, [cost]);

  return (
    <form action={createVehicleAction} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle>Registro de unidad</CardTitle>
              <CardDescription>Datos necesarios para compra, publicación y venta.</CardDescription>
            </div>
            <Badge variant="secondary">Inventario</Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6">
          <FormSection title="Identificación" icon={CarFront}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Marca" name="brand" placeholder="Toyota" required />
              <Field label="Modelo" name="model" placeholder="Corolla XEI" required />
              <Field label="Año" name="year" type="number" min="1990" max="2027" placeholder="2020" required />
              <Field
                label="Kilometraje"
                name="kilometers"
                type="number"
                min="0"
                placeholder="52000"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label htmlFor="fuelType">Combustible</Label>
                <Select id="fuelType" name="fuelType" defaultValue="Gasolina" required>
                  <option>Gasolina</option>
                  <option>Diesel</option>
                  <option>Híbrido</option>
                  <option>Eléctrico</option>
                  <option>GNV</option>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="transmission">Transmisión</Label>
                <Select id="transmission" name="transmission" defaultValue="Automática" required>
                  <option>Manual</option>
                  <option>Automática</option>
                  <option>CVT</option>
                </Select>
              </div>
              <Field label="Color" name="color" placeholder="Gris plata" required />
            </div>
          </FormSection>

          <Separator />

          <FormSection title="Operación comercial" icon={BadgeDollarSign}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="acquisitionCost">Costo de compra USD</Label>
                <Input
                  id="acquisitionCost"
                  name="acquisitionCost"
                  inputMode="decimal"
                  value={cost}
                  onChange={(event) => setCost(event.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Estado inicial</Label>
                <Select id="status" name="status" defaultValue="available">
                  <option value="available">Disponible</option>
                  <option value="reserved">Reservado</option>
                </Select>
              </div>
            </div>
          </FormSection>

          <Separator />

          <FormSection title="Publicación" icon={ImageIcon}>
            <Field label="URL de imagen" name="imageUrl" placeholder="https://..." type="url" />

            <div className="grid gap-2">
              <Label htmlFor="notes" className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4" aria-hidden="true" />
                Observaciones
              </Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="Inspección mecánica, estado de papeles, detalles comerciales..."
              />
            </div>
          </FormSection>
        </CardContent>
      </Card>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:h-fit">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle>Margen automático</CardTitle>
              </div>
              <Badge>35%</Badge>
            </div>
            <CardDescription>Vista previa del precio final.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <PriceLine label="Compra" value={formatCurrency(Number(cost.replace(",", ".")) || 0)} />
            <PriceLine label="Ganancia 35%" value={formatCurrency(pricing.profit)} />
            <Separator />
            <div className="rounded-md border bg-primary p-4 text-primary-foreground">
              <p className="text-sm text-primary-foreground/75">Precio de venta</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">
                {formatCurrency(pricing.listPrice)}
              </p>
            </div>
            <Button className="w-full" type="submit">
              <Save aria-hidden="true" />
              Guardar vehículo
            </Button>
          </CardContent>
        </Card>
      </aside>
    </form>
  );
}

function FormSection({
  title,
  icon: Icon,
  children
}: {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-md border bg-muted/50 text-muted-foreground">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <h2 className="text-sm font-medium">{title}</h2>
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  name,
  ...props
}: {
  label: string;
  name: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} {...props} />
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
