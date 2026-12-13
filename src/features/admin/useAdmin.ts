
import { useState, useEffect, useRef } from 'react';
import type { Session } from '@supabase/supabase-js';

import { db, check, configured } from '../../lib/supabase';
import { useRealtime } from '../../hooks/useRealtime';
import { loadAdmin } from './admin.service';

import type {
    Product,
    Layout,
    Order,
    Movement
} from '../../types/domain';

export function useAdmin() {

    const [session, S] = useState<Session | null>(null);
    const [admin, A] = useState(false);
    const [sessionReady, setSessionReady] = useState(false);
    const [verifiedUser, setVerifiedUser] = useState<string | null | undefined>(undefined);
    const authReady = sessionReady && verifiedUser === (session?.user.id ?? null);
    const [products, P] = useState<Product[]>([]);
    const [layout, L] = useState<Layout | null>(null);
    const [orders, O] = useState<Order[]>([]);
    const [movements, M] = useState<Movement[]>([]);
    const [msg, Q] = useState('');
    const [busy, B] = useState(false);

    const publishedLayout = useRef<Layout | null>(null);
    const requestId = useRef(0);

    // Ejecutar operaciones administrativas
    async function run(fn: () => Promise<unknown>) {
        B(true);
        Q('');

        try {
            await fn();
        } catch (e) {
            Q(
                e instanceof Error
                    ? e.message
                    : typeof e === 'object' &&
                      e &&
                      'message' in e
                        ? String(e.message)
                        : String(e)
            );
        } finally {
            B(false);
        }
    }

    // Carga inicial o actualización manual
    async function load() {
        const id = ++requestId.current;
        const d = await loadAdmin();

        if (id !== requestId.current) return;

        P(d.products);
        L(d.layout);
        O(d.orders);
        M(d.movements);

        publishedLayout.current = d.layout;
    }

    // Actualización automática sin recargar la página
    async function refreshRealtime() {
        const id = ++requestId.current;
        const d = await loadAdmin();

        if (id !== requestId.current) return;

        P(d.products);
        O(d.orders);
        M(d.movements);

        // Proteger la distribución que se está editando
        const previous = publishedLayout.current;

        L(current => {
            const hasChanges =
                JSON.stringify(current) !==
                JSON.stringify(previous);

            if (hasChanges) {
                return current;
            }

            return d.layout;
        });

        publishedLayout.current = d.layout;
    }

    // Autenticación
    useEffect(() => {
        if (!configured) return;

        const { data } = db.auth.onAuthStateChange((_, s) => {
            S(s);
            setSessionReady(true);
        });
        return () => data.subscription.unsubscribe();
    }, []);

    // Verificar permisos administrativos
    useEffect(() => {
        if (!sessionReady) return;
        let active = true;
        const userId = session?.user.id ?? null;
        setVerifiedUser(undefined);

        A(false);
        requestId.current++;

        if (session) {
            void run(async () => {
                const yes = check(
                    await db.rpc('is_admin')
                );

                if (!active) return;

                if (yes) {
                    await load();

                    if (active) A(true);
                } else {
                    Q('Cuenta sin permiso administrativo');
                }
            }).finally(() => { if (active) setVerifiedUser(userId); });
        } else {
            setVerifiedUser(null);
            P([]);
            L(null);
            O([]);
            M([]);

            publishedLayout.current = null;
        }

        return () => {
            active = false;
            requestId.current++;
        };
    }, [sessionReady, session?.user?.id]);

    // Activar Realtime únicamente para administradores
    useRealtime(
        configured && Boolean(session) && admin,
        refreshRealtime
    );

    return {
        session,
        authReady,
        admin,
        products,
        layout,
        L,
        orders,
        movements,
        msg,
        Q,
        busy,
        run,
        load
    };
}

export type AdminState = ReturnType<typeof useAdmin>;
