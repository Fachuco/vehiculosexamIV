import Link from "next/link";
import { Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[55vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">404</p>
      <h1 className="text-3xl font-semibold">Pantalla no encontrada</h1>
      <p className="max-w-md text-muted-foreground">
        La ruta solicitada no existe en el sistema de ventas.
      </p>
      <Button asChild>
        <Link href="/dashboard">
          <Gauge aria-hidden="true" />
          Volver al dashboard
        </Link>
      </Button>
    </main>
  );
}
