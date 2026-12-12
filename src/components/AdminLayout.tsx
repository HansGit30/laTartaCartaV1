
import { useState } from 'react';
import type { ReactNode } from 'react';
import type { Tab } from '../types/domain';
import { db } from '../lib/supabase';
import './AdminLayout.css';

const groups: [string, Tab[]][] = [
    ['INICIO', ['Dashboard']],
    ['CATÁLOGO', [
        'Productos',
        'Carta del día',
        'Ofertas',
        'Vitrinas'
    ]],
    ['OPERACIONES', [
        'Inventario',
        'Pedidos',
        'Ventas'
    ]]
];

const paths: Record<Tab, string> = {
    Bebidas: 'M5 7h14l-2 14H7z M4 7h16 M12 7l3-5',
    Helados: 'M7 12l5 10 5-10 M6 12h12a6 6 0 1 0-12 0',
    Dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    Productos: 'M3 10h18v11H3z M3 10l9-7 9 7 M3 15h18',
    'Carta del día': 'M4 5h16v16H4z M4 10h16 M8 2v6 M16 2v6',
    Vitrinas: 'M3 3h18v18H3z M3 9h18 M3 15h18',
    Inventario: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 5 9-5 M12 12v9',
    Pedidos: 'M3 4h3l3 12h10l2-9H7 M9 20h1 M18 20h1',
    Ventas: 'M4 3h16v18H4z M8 8h8 M8 12h8 M8 16h5',
    Ofertas: 'M3 3h8l10 10-8 8L3 11z M7 7h.01',
};

export function NavIcon({ tab }: { tab: Tab }) {
    return (
        <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
        >
            <path d={paths[tab]} />
        </svg>
    );
}

type AdminLayoutProps = {
    tab: Tab;
    onTab: (t: Tab) => void;
    children: ReactNode;
    onRefresh: () => void;
    busy: boolean;
    msg: string;
};

function moduleName(tab: Tab) {
    return tab === 'Dashboard'
        ? 'Panel de control'
        : tab;
}

export default function AdminLayout({
    tab,
    onTab,
    children,
    msg
}: AdminLayoutProps) {

    const [open, S] = useState(false);
    const [query, Q] = useState('');

    return (
        <div className="shell">

            {/* SIDEBAR */}

            <aside className={open ? 'shown' : ''}>

                <div className="brand">
                    <div>
                        <strong>La Tarta</strong>
                        <small>GESTIÓN COMERCIAL</small>
                    </div>
                </div>

                {groups.map(([g, tabs]) => (
                    <div className="navgroup" key={g}>

                        <small>{g}</small>

                        {tabs
                            .filter(t =>
                                t.toLowerCase().includes(
                                    query.toLowerCase()
                                ) ||
                                moduleName(t).toLowerCase().includes(
                                    query.toLowerCase()
                                )
                            )
                            .map(t => (
                                <button
                                    key={t}
                                    className={tab === t ? 'active' : ''}
                                    onClick={() => {
                                        onTab(t);
                                        S(false);
                                        Q('');
                                    }}
                                >
                                    <NavIcon tab={t} />
                                    {moduleName(t)}
                                </button>
                            ))}

                    </div>
                ))}

                <a
                    className="btn-carta"
                    href="/carta"
                    target="_blank"
                    rel="noreferrer"
                >
                    Abrir carta 3D ↗
                </a>

                <div className="sidebarfoot">

                    <button
                        className="btn-logout"
                        onClick={() => db.auth.signOut()}
                    >
                        Cerrar sesión
                    </button>

                    <small>La Tarta · v3.0</small>

                </div>

            </aside>

            {/* CONTENIDO PRINCIPAL */}

            <div className="workspace">

                {/* NAVBAR */}

                <div className="topbar">

                    <button
                        type="button"
                        className="plain"
                        onClick={() => S(!open)}
                        aria-label="Abrir menú"
                        aria-expanded={open}
                    >
                        ☰
                    </button>

                    <span className="topbar-breadcrumb">
                        Inicio / {moduleName(tab)}
                    </span>

                    <div className="topactions">

                        {/* NUEVO BUSCADOR */}

                        <div className="module-search">

                            <svg
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="11" cy="11" r="7" />
                                <path d="m20 20-4-4" />
                            </svg>

                            <input
                                type="search"
                                placeholder="Buscar módulo..."
                                aria-label="Buscar módulo"
                                value={query}
                                onChange={e => {
                                    Q(e.target.value);
                                    S(true);
                                }}
                            />

                        </div>

                    </div>

                </div>

                {/* CONTENIDO DEL MÓDULO */}

                <main>

                    {tab !== 'Carta del día' && tab !== 'Vitrinas' &&  tab !== 'Inventario' &&  (
                        <header>
                            <div>
                                <h2>{moduleName(tab)}</h2>
                                <p>
                                    Gestión de tu cafetería y pastelería
                                </p>
                            </div>
                        </header>
                    )}

                    {msg && (
                        <p className="notice">{msg}</p>
                    )}

                    {children}

                </main>

            </div>

        </div>
    );
}
