import { useState } from 'react';
import { db } from '../../lib/supabase';
import type { AdminState } from '../admin/useAdmin';
import './login.css';

export default function Login({ state }: { state: AdminState }) {
    const { session, msg, busy, run } = state;
    const [visible, setVisible] = useState(false);
    return (
        <main className="lt-auth-page">
            <section className="lt-auth-card" aria-labelledby="lt-auth-title">
                <header className="lt-auth-brand"><strong>La Tarta</strong><span>Panel de administración</span></header>
                <h1 id="lt-auth-title">Iniciar sesión</h1>
                <p className="lt-auth-intro">Ingresa tus credenciales para continuar.</p>
                <form className="lt-auth-form" onSubmit={e => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget);
                    run(async () => {
                        const { error } = await db.auth.signInWithPassword({ email: String(f.get('email')).trim(), password: String(f.get('password')) });
                        if (error) throw error;
                    });
                }}>
                    <label className="lt-auth-field"><span>Correo electrónico</span><input name="email" type="email" placeholder="correo@ejemplo.com" autoComplete="username" required /></label>
                    <div className="lt-auth-field lt-auth-password"><label htmlFor="lt-password">Contraseña</label><input id="lt-password" name="password" type={visible ? 'text' : 'password'} placeholder="••••••••" autoComplete="current-password" required /><button type="button" className="lt-auth-eye" aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'} aria-pressed={visible} onClick={() => setVisible(v => !v)}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>{!visible && <path d="m3 3 18 18"/>}</svg></button></div>
                    {msg && <p className="lt-auth-message" role="status">{msg}</p>}
                    <button type="submit" className="lt-auth-submit" disabled={busy}>{busy ? 'Ingresando…' : 'Iniciar sesión'}</button>
                </form>
                {session && <button type="button" className="lt-auth-signout" onClick={() => void db.auth.signOut()}>Cerrar sesión</button>}
                <a className="lt-auth-link" target="_blank" href="/carta">Ver carta de La Tarta <span aria-hidden="true">→</span></a>
                <footer>La Tarta · Gestión comercial</footer>
            </section>
        </main>
    );
}
