# AutoMargen

Sistema web full stack para venta de vehículos de segunda mano. Calcula automáticamente un margen de ganancia del **35%** sobre el costo de compra y registra ventas en un dashboard financiero.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS con estructura de componentes estilo shadcn/ui
- Supabase como base de datos
- Patrones Repository, Strategy y Factory
- Referencia de calidad ISO/IEC 25010

## Ejecutar

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

La app funciona con datos demo si no configuras Supabase. Para conectar Supabase:

1. Crea un proyecto en Supabase.
2. Ejecuta `supabase/schema.sql` en el SQL editor.
3. Crea `.env.local` basado en `.env.example`.
4. Reinicia el servidor.

```bash
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
```

## Regla de negocio

El precio de venta se calcula con una utilidad fija del 35%.

```txt
precio_venta = costo_compra * 1.35
ganancia = costo_compra * 0.35
```

Ejemplo:

```txt
Compra: 10000 USD
Ganancia: 3500 USD
Venta: 13500 USD
```

## Módulos

- `Dashboard`: inversión, valor publicado, ganancia esperada y ganancia realizada.
- `Vehículos`: inventario, precio calculado y formulario de venta.
- `Ventas`: historial de operaciones y utilidad real.
- `Calidad ISO`: evidencia de ISO/IEC 25010 y patrones de modelado.

## Estructura clave

- `lib/domain`: entidades y estrategia de precio.
- `lib/repositories`: acceso a datos con Repository.
- `lib/patterns`: Factory de vehículos.
- `app/actions.ts`: acciones full stack para registrar vehículos y ventas.
- `supabase/schema.sql`: tablas, RLS, datos demo y función transaccional.
