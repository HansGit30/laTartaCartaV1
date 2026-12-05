# La Tarta V3
React + TypeScript, Supabase, Node/Vercel Functions y escena Three.js original.

## Actualizar desde V2 (base existente)
1. Guarda una copia de tu proyecto y de tus datos de Supabase.
2. SQL Editor > New query: ejecuta únicamente `supabase/migrations/003_inventory.sql`. No vuelvas a ejecutar setup.sql. La migración conserva los datos y usuarios. Los movimientos anteriores se muestran como históricos sin inventar motivos o saldos.
3. Copia `.env.local` del proyecto anterior a la raíz de V3 (junto a package.json).
4. En PowerShell, dentro de V3: `npm install`, `npm run typecheck`, `npm run dev`.
5. Abre http://localhost:5173/admin y http://localhost:5173/carta.html.

## Instalación nueva (solo si no existe base)
Ejecuta setup.sql, luego add-beverages.sql si deseas las bebidas iniciales, luego migrations/003_inventory.sql. Crea usuario en Authentication y agrega su UUID a public.admins. Copia .env.example a .env.local y configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (clave pública). Nunca uses una clave secreta en React.

## Flujo
Postres/Bebidas/Helados: datos comerciales, stock de solo lectura. Inventario: Stock, Ingresos, Salidas, Mermas y Kardex. Carta del día: selección de productos con precio y stock. Vitrinas: posiciones. Pedidos: confirmar venta o cancelar. La confirmación descuenta stock y registra el movimiento en una transacción; pedidos pendientes no reservan stock. La carta se actualiza al recargar.

## Prueba recomendada
Registra ingreso de 10 alfajores, salida de 2, merma de 1: stock 7. Publica el producto con precio y crea pedido de 2, confirma: stock 5. Verifica Kardex y que una segunda confirmación no descuente. Intenta salida de 6: debe rechazarse. Comprueba que editar precio no cambia stock. Haz pruebas en productos de prueba antes de operar comercialmente.

## Vercel
Importa repositorio GitHub, preset Vite, build npm run build, output dist. Configura las mismas variables públicas. No subas .env.local. Usa plan adecuado para uso comercial.

## Límites
Escena original JavaScript con CDN, no migrada a React Three Fiber. Sin GLB personalizado, fidelización, pagos, inventario de insumos ni reserva de stock. Umbral de stock bajo 3. Kardex usa la consulta existente de Supabase (límite de filas del API; paginación pendiente). No se probó contra Supabase real. Revisar seguridad, pedidos anónimos y concurrencia antes de producción.
