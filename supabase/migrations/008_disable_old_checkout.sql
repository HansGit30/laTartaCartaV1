-- Ejecutar solo después de desplegar y probar el checkout nuevo.
revoke execute on function public.create_order(jsonb) from public, anon, authenticated;
