
import { useEffect, useRef } from 'react';
import { db, configured } from '../lib/supabase';

export function useRealtime(
    enabled: boolean,
    onChange: () => Promise<void>
) {
    const callback = useRef(onChange);

    useEffect(() => {
        callback.current = onChange;
    }, [onChange]);

    useEffect(() => {
        if (!configured || !enabled) return;

        let timer: ReturnType<typeof setTimeout>;
        let active = true;

        function refresh() {
            clearTimeout(timer);

            timer = setTimeout(() => {
                if (!active) return;

                void callback.current().catch(error => {
                    console.error(
                        'Error de sincronización:',
                        error
                    );
                });
            }, 350);
        }

        const channel = db
            .channel('la-tarta-admin-realtime')

            // Productos
            .on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'products'
            }, refresh)

            // Distribución de vitrinas
            .on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'layouts'
            }, refresh)

            // Pedidos
            .on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'orders'
            }, refresh)

            // Inventario
            .on('postgres_changes', {
                event: '*',
                schema: 'public',
                table: 'inventory_movements'
            }, refresh)

            .subscribe(status => {
                if (status === 'SUBSCRIBED') {
                    console.log(
                        'La Tarta: Realtime conectado'
                    );

                    refresh();
                }

                if (
                    status === 'CHANNEL_ERROR' ||
                    status === 'TIMED_OUT'
                ) {
                    console.warn('Realtime:', status);
                }
            });

        return () => {
            active = false;
            clearTimeout(timer);
            void db.removeChannel(channel);
        };

    }, [enabled]);
}
