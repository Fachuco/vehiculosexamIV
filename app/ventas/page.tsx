import Link from "next/link";
import { BadgeDollarSign, CircleDollarSign, PlusCircle, ReceiptText, TrendingUp } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PageHeading } from "@/components/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/format";
import { getVehicleRepository } from "@/lib/repositories/repository-provider";

export const dynamic = "force-dynamic";

export default async function SalesPage() {
  const repository = getVehicleRepository();
  const sales = await repository.listSales();
  const totalProfit = sales.reduce((total, sale) => total + sale.profitAmount, 0);
  const totalRevenue = sales.reduce((total, sale) => total + sale.salePrice, 0);
  const totalCost = sales.reduce((total, sale) => total + sale.acquisitionCost, 0);
  const averageMargin = totalCost ? (totalProfit / totalCost) * 100 : 0;

  return (
    <main>
      <PageHeading
        eyebrow="Ventas"
        title="Registro de ganancias"
        description="Historial de ventas cerradas con utilidad calculada sobre el costo real de compra."
        action={
          <Button asChild>
            <Link href="/vehiculos">
              <PlusCircle aria-hidden="true" />
              Vender desde inventario
            </Link>
          </Button>
        }
      />

      <section className="dashboard-grid mb-6 gap-4">
        <MetricCard
          title="Operaciones"
          value={String(sales.length)}
          detail="Ventas cerradas en el sistema"
          icon={ReceiptText}
          progress={Math.min(100, sales.length * 20)}
        />
        <MetricCard
          title="Ingresos"
          value={formatCurrency(totalRevenue)}
          detail="Total vendido al cliente final"
          icon={CircleDollarSign}
          tone="cyan"
          progress={Math.min(100, totalRevenue / 500)}
        />
        <MetricCard
          title="Utilidad"
          value={formatCurrency(totalProfit)}
          detail="Ganancia acumulada neta"
          icon={BadgeDollarSign}
          tone="accent"
          progress={Math.min(100, totalProfit / 200)}
        />
        <MetricCard
          title="Margen promedio"
          value={`${averageMargin.toFixed(1)}%`}
          detail="Utilidad sobre costo de compra"
          icon={TrendingUp}
          tone="primary"
          progress={averageMargin}
        />
      </section>

      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>Ventas registradas</CardTitle>
            <CardDescription>Ganancia total acumulada: {formatCurrency(totalProfit)}</CardDescription>
          </div>
          <Badge variant="secondary">{sales.length} operaciones</Badge>
        </CardHeader>
        <CardContent>
          {sales.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehículo</TableHead>
                  <TableHead>Comprador</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Compra</TableHead>
                  <TableHead className="text-right">Venta</TableHead>
                  <TableHead className="text-right">Ganancia</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium">{sale.vehicleName}</TableCell>
                    <TableCell>
                      <div>{sale.buyerName}</div>
                      {sale.buyerEmail ? (
                        <div className="text-xs text-muted-foreground">{sale.buyerEmail}</div>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(sale.soldAt)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(sale.acquisitionCost)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(sale.salePrice)}</TableCell>
                    <TableCell className="text-right font-semibold text-primary">
                      {formatCurrency(sale.profitAmount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-md border bg-muted/35 p-8 text-center">
              <BadgeDollarSign className="h-10 w-10 text-primary" aria-hidden="true" />
              <p className="font-medium">Aún no hay ventas cerradas</p>
              <p className="max-w-md text-sm text-muted-foreground">
                Entra al inventario y confirma una venta para alimentar este registro financiero.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
