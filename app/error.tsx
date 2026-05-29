"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[55vh] flex-col items-center justify-center gap-4 text-center">
      <AlertTriangle className="h-10 w-10 text-destructive" aria-hidden="true" />
      <h1 className="text-3xl font-semibold">No se pudo completar la operación</h1>
      <p className="max-w-xl text-muted-foreground">{error.message}</p>
      <Button onClick={reset}>
        <RotateCcw aria-hidden="true" />
        Intentar otra vez
      </Button>
    </main>
  );
}
