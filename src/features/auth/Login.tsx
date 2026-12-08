
import { db } from '../../lib/supabase';
import type { AdminState } from '../admin/useAdmin';

export default function Login({
    state
}: {
    state: AdminState;
}) {
    const { session, msg, busy, run } = state;

    return (
        <main className="login">
            <h1>La Tarta</h1>
            <p>Administración</p>

            <form
                onSubmit={e => {
                    e.preventDefault();

                    const f = new FormData(e.currentTarget);

                    run(async () => {
                        const { error } =
                            await db.auth.signInWithPassword({
                                email: String(f.get('email')),
                                password: String(f.get('password'))
                            });

                        if (error) {
                            throw error;
                        }
                    });
                }}
            >
                <input
                    name="email"
                    type="email"
                    placeholder="Correo"
                    required
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Contraseña"
                    required
                />

                <button disabled={busy}>
                    Ingresar
                </button>
            </form>

            {session && (
                <button onClick={() => db.auth.signOut()}>
                    Cerrar sesión
                </button>
            )}

            <p>{msg}</p>

            <a href="/carta.html">Ver carta</a>
        </main>
    );
}
