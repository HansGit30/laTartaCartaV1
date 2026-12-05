
import { useState } from 'react';
import { publishLayout } from './showcases.service';
import type { AdminState } from '../admin/useAdmin';
import './showcases.css';

export default function Showcases({
    state
}: {
    state: AdminState;
}) {
    const {
        products,
        layout,
        L,
        Q,
        busy,
        run
    } = state;

    const [selectedVitrine, setSelectedVitrine] =
        useState('normal');

    const [selectedFloor, setSelectedFloor] =
        useState(0);

    if (!layout) return null;

    type VitrineKey = keyof typeof layout;

    const vitrine = selectedVitrine as VitrineKey;
    const rows = layout[vitrine] || [];
    const currentRow = rows[selectedFloor] || [];

    const availableProducts = products.filter(p =>
        p.active &&
        p.daily &&
        p.stock > 0 &&
        ['Tortas y postres', 'Repostería'].includes(p.category)
    );

    function selectFloor(v: string, floor: number) {
        setSelectedVitrine(v);
        setSelectedFloor(floor);
    }

    function changeDivisions(n: number) {
        if (!layout) return;

        if (
            n < currentRow.length &&
            currentRow.slice(n).some(Boolean) &&
            !confirm('¿Quitar posiciones ocupadas?')
        ) {
            return;
        }

        L({
            ...layout,
            [vitrine]: rows.map((row, i) =>
                i === selectedFloor
                    ? Array.from(
                        { length: n },
                        (_, k) => row[k] || null
                    )
                    : row
            )
        });
    }

    function changeProduct(position: number, id: string) {
        if (!layout) return;

        L({
            ...layout,
            [vitrine]: rows.map((row, i) =>
                i === selectedFloor
                    ? row.map((value, j) =>
                        j === position ? id || null : value
                    )
                    : row
            )
        });
    }

    return (
        <div className="sc-editor">

            <div className="sc-heading">
                <div>
                    <h2>Distribución de vitrinas</h2>
                    <p>
                        Selecciona un piso y organiza los postres.
                    </p>
                </div>

                <button
                    disabled={busy}
                    onClick={() =>
                        run(async () => {
                            await publishLayout(layout);
                            Q('Distribución publicada. Recarga la carta.');
                        })
                    }
                >
                    {busy
                        ? 'Publicando...'
                        : 'Publicar distribución'}
                </button>
            </div>

            <div className="sc-workspace">

                {/* VISTA PREVIA */}
                <article className="sc-panel">

                    <div className="sc-panel-heading">
                        <h3>Vista previa</h3>
                        <span className="sc-live">
                            Vista en tiempo real
                        </span>
                    </div>

                    <p className="sc-description">
                        Haz clic sobre un piso para modificarlo.
                    </p>

                    <div className="sc-preview">

                        {Object.keys(layout)
                            .sort((a, b) => a === 'normal' ? -1 : b === 'normal' ? 1 : 0)
                            .map(v => {
                                const floors =
                                    layout[v as VitrineKey] || [];

                                if (!floors.length) return null;

                                return (
                                    <div
                                        key={v}
                                        className={`sc-vitrine ${v === 'normal'
                                                ? 'sc-normal'
                                                : 'sc-refrigerada'
                                            }`}
                                    >
                                        <h4>
                                            {v === 'normal'
                                                ? 'Vitrina normal'
                                                : 'Vitrina refrigerada'}
                                        </h4>

                                        <div className="sc-glass">

                                            {floors.map((row, i) => (
                                                <button
                                                    type="button"
                                                    key={i}
                                                    onClick={() =>
                                                        selectFloor(v, i)
                                                    }
                                                    className={
                                                        `sc-floor ${selectedVitrine === v &&
                                                            selectedFloor === i
                                                            ? 'sc-selected'
                                                            : ''
                                                        }`
                                                    }
                                                >
                                                    <span className="sc-floor-label">
                                                        Piso {i + 1}
                                                    </span>

                                                    <div
                                                        className="sc-floor-slots"
                                                        style={{
                                                            gridTemplateColumns:
                                                                `repeat(${row.length}, minmax(0, 1fr))`
                                                        }}
                                                    >
                                                        {row.map((id, j) => {
                                                            const product =
                                                                products.find(
                                                                    p => p.id === id
                                                                );

                                                            return (
                                                                <div
                                                                    key={j}
                                                                    className="sc-preview-slot"
                                                                >
                                                                    {product ? (
                                                                        <>
                                                                            <div className="sc-cake">
                                                                                <div />
                                                                                <div />
                                                                                <div />
                                                                            </div>

                                                                            <span
                                                                                title={product.name}
                                                                            >
                                                                                {product.name}
                                                                            </span>
                                                                        </>
                                                                    ) : (
                                                                        <div className="sc-empty">
                                                                            +
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>

                                        <div className="sc-base">
                                            {v === 'normal' && (
                                                <div className="sc-brand">
                                                    LA TARTA
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                    </div>

                    <div className="sc-legend">
                        <span />
                        Piso seleccionado
                    </div>

                </article>

                {/* EDITOR */}
                <article className="sc-panel">

                    <h3>Editor de distribución</h3>

                    <label className="sc-label">
                        Seleccionar vitrina
                    </label>

                    <div className="sc-tabs">
                        {Object.keys(layout).map(v => (
                            <button
                                key={v}
                                type="button"
                                className={
                                    selectedVitrine === v
                                        ? 'sc-active'
                                        : ''
                                }
                                onClick={() => selectFloor(v, 0)}
                            >
                                {v === 'normal'
                                    ? 'Normal'
                                    : 'Refrigerada'}
                            </button>
                        ))}
                    </div>

                    <label className="sc-label">
                        Seleccionar piso
                    </label>

                    <div className="sc-floor-tabs">
                        {rows.map((row, i) => (
                            <button
                                key={i}
                                type="button"
                                className={
                                    selectedFloor === i
                                        ? 'sc-active'
                                        : ''
                                }
                                onClick={() => setSelectedFloor(i)}
                            >
                                <strong>Piso {i + 1}</strong>
                                <small>
                                    {row.length} espacios
                                </small>
                            </button>
                        ))}
                    </div>

                    <div className="sc-editing">
                        <small>EDITANDO ACTUALMENTE</small>

                        <h3>Piso {selectedFloor + 1}</h3>

                        <p>
                            Vitrina {
                                selectedVitrine === 'normal'
                                    ? 'normal'
                                    : 'refrigerada'
                            }
                            {' · '}
                            {
                                selectedFloor === 0
                                    ? 'Nivel superior'
                                    : selectedFloor === rows.length - 1
                                        ? 'Nivel inferior'
                                        : 'Nivel intermedio'
                            }
                        </p>
                    </div>

                    <label className="sc-label">
                        Cantidad de divisiones
                    </label>

                    <div className="sc-divisions">
                        {[1, 2, 3, 4, 5, 6].map(n => (
                            <button
                                key={n}
                                type="button"
                                className={
                                    currentRow.length === n
                                        ? 'sc-active'
                                        : ''
                                }
                                onClick={() => changeDivisions(n)}
                            >
                                {n}
                            </button>
                        ))}
                    </div>

                    <label className="sc-label">
                        Distribución de postres
                    </label>

                    <div className="sc-product-grid">

                        {currentRow.map((id, j) => {
                            const product = products.find(
                                p => p.id === id
                            );

                            return (
                                <div
                                    className="sc-product-card"
                                    key={j}
                                >
                                    <span>
                                        Posición {j + 1}
                                    </span>

                                    <div className="sc-product-preview">
                                        {product ? (
                                            <>
                                                <div className="sc-cake sc-cake-large">
                                                    <div />
                                                    <div />
                                                    <div />
                                                </div>

                                                <strong>
                                                    {product.name}
                                                </strong>
                                            </>
                                        ) : (
                                            <>
                                                <strong>+</strong>
                                                <small>
                                                    Espacio vacío
                                                </small>
                                            </>
                                        )}
                                    </div>

                                    <select
                                        value={id || ''}
                                        onChange={e =>
                                            changeProduct(
                                                j,
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="">
                                            Vacío
                                        </option>

                                        {products
                                            .filter(p =>
                                                availableProducts.some(
                                                    a => a.id === p.id
                                                ) || p.id === id
                                            )
                                            .map(p => (
                                                <option
                                                    key={p.id}
                                                    value={p.id}
                                                >
                                                    {p.name}
                                                </option>
                                            ))}
                                    </select>
                                </div>
                            );
                        })}
                    </div>

                </article>
            </div>

            <p className="sc-footer-note">
                Los cambios se reflejan en la vista previa.
                La carta pública solo se actualiza al publicar
                la distribución.
            </p>

        </div>
    );
}
