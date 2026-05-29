import { PageHeading } from "@/components/page-heading";
import { VehicleForm } from "@/components/vehicle-form";

export default function NewVehiclePage() {
  return (
    <main>
      <PageHeading
        eyebrow="Nueva compra"
        title="Registrar vehículo"
        description="El sistema aplica automáticamente el 35% de ganancia para definir el precio publicado."
      />
      <VehicleForm />
    </main>
  );
}
