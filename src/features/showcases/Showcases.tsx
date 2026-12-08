
import { useState } from 'react';
import { publishLayout } from './showcases.service';
import type { AdminState } from '../admin/useAdmin';
import './showcases.css';

type FloorDraft = (string | null)[];

export default function Showcases({ state }: { state: AdminState }) {
    const { products, layout, L, Q, busy, run } = state;

    const [selectedVitrine, setSelectedVitrine] = useState('normal');
    const [selectedFloor, setSelectedFloor] = useState(0);
    const [draftRow, setDraftRow] = useState<FloorDraft>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (!layout) return null;

    type VitrineKey = keyof typeof layout;

    const vitrine = selectedVitrine as VitrineKey;
    const rows = layout[vitrine] || [];

    const availableProducts = products.filter(p =>
        p.active &&
        p.daily &&
        p.stock > 0 &&
        ['Tortas y postres', 'Repostería'].includes(p.category)
    );

    function openFloor(v: string, floor: number) {
        const key = v as VitrineKey;
        const row = layout?.[key]?.[floor];

        if (!row) return;

        setSelectedVitrine(v);
        setSelectedFloor(floor);
        setDraftRow([...row]);
        setIsModalOpen(true);
    }

    function changeDivisions(n: number) {
        if (n < draftRow.length && draftRow.slice(n).some(Boolean)) {
            const confirmed = window.confirm(
                '¿Quitar las posiciones ocupadas que exceden la nueva cantidad de divisiones?'
            );

            if (!confirmed) return;
        }

        setDraftRow(current =>
            Array.from({ length: n }, (_, index) => current[index] || null)
        );
    }

    function changeProduct(position: number, id: string) {
        setDraftRow(current =>
            current.map((value, index) =>
                index === position ? id || null : value
            )
        );
    }

    function saveFloor() {
        if (!layout) return;

        L({
            ...layout,
            [vitrine]: rows.map((row, index) =>
                index === selectedFloor ? [...draftRow] : row
            )
        });

        setIsModalOpen(false);

        Q(
            `Cambios guardados en ${
                selectedVitrine === 'normal'
                    ? 'vitrina normal'
                    : 'vitrina refrigerada'
            }, piso ${selectedFloor + 1}.`
        );
    }

    const selectedFloorName = selectedFloor === 0
        ? 'Nivel superior'
        : selectedFloor === rows.length - 1
            ? 'Nivel inferior'
            : 'Nivel intermedio';

    return (
        <div className="sc-editor">

            <div className="sc-heading">
                <div>
                    <h2>Distribución de vitrinas</h2>
                    <p>Selecciona un piso para organizar los postres.</p>
                </div>

                <button
                    type="button"
                    className="sc-publish"
                    disabled={busy}
                    onClick={() => run(async () => {
                        await publishLayout(layout);
                        Q('Distribución publicada. La carta 3D ya puede mostrar los cambios.');
                    })}
                >
                    {busy ? 'Publicando...' : 'Publicar distribución'}
                </button>
            </div>

            <article className="sc-panel sc-preview-panel">

                <div className="sc-panel-heading">
                    <h3>Vista previa</h3>
                    <span className="sc-live">Vista en tiempo real</span>
                </div>

                <p className="sc-description">
                    Toca cualquier piso de las vitrinas para configurar sus divisiones y productos.
                </p>

                <div className="sc-preview">

                    {Object.keys(layout)
                        .sort((a, b) =>
                            a === 'normal' ? -1 : b === 'normal' ? 1 : 0
                        )
                        .map(v => {
                            const floors = layout[v as VitrineKey] || [];

                            if (!floors.length) return null;

                            return (
                                <div
                                    key={v}
                                    className={`sc-vitrine ${
                                        v === 'normal'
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

                                        {floors.map((row, index) => (
                                            <button
                                                type="button"
                                                key={index}
                                                aria-label={`Editar ${
                                                    v === 'normal'
                                                        ? 'vitrina normal'
                                                        : 'vitrina refrigerada'
                                                }, piso ${index + 1}`}
                                                onClick={() => openFloor(v, index)}
                                                className={`sc-floor ${
                                                    selectedVitrine === v &&
                                                    selectedFloor === index
                                                        ? 'sc-selected'
                                                        : ''
                                                }`}
                                            >
                                                <span className="sc-floor-label">
                                                    Piso {index + 1}
                                                </span>

                                                <div
                                                    className="sc-floor-slots"
                                                    style={{
                                                        gridTemplateColumns: `repeat(${Math.max(
                                                            row.length,
                                                            1
                                                        )}, minmax(0, 1fr))`
                                                    }}
                                                >
                                                    {row.map((id, position) => {
                                                        const product = products.find(
                                                            p => p.id === id
                                                        );

                                                        return (
                                                            <div
                                                                className="sc-preview-slot"
                                                                key={position}
                                                            >
                                                                {product ? (
                                                                    <>
                                                                        <div className="sc-cake">
                                                                            <div />
                                                                            <div />
                                                                            <div />
                                                                        </div>

                                                                        <span title={product.name}>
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

                                                <span className="sc-floor-edit-hint">
                                                    Tocar para editar
                                                </span>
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

            {isModalOpen && (
                <div
                    className="sc-modal-backdrop"
                    role="presentation"
                    onMouseDown={event => {
                        if (event.target === event.currentTarget) {
                            setIsModalOpen(false);
                        }
                    }}
                    onKeyDown={event => {
                        if (event.key === 'Escape') {
                            setIsModalOpen(false);
                        }
                    }}
                >
                    <section
                        className="sc-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="sc-modal-title"
                        onMouseDown={event => event.stopPropagation()}
                    >

                        <header className="sc-modal-header">

                            <div>
                                <span className="sc-modal-eyebrow">
                                    EDITOR DE DISTRIBUCIÓN
                                </span>

                                <h3 id="sc-modal-title">
                                    Piso {selectedFloor + 1}
                                </h3>

                                <p>
                                    {selectedVitrine === 'normal'
                                        ? 'Vitrina normal'
                                        : 'Vitrina refrigerada'}
                                    {' · '}
                                    {selectedFloorName}
                                </p>
                            </div>

                            {/* BOTÓN CERRAR CORREGIDO */}
                            <button
                                type="button"
                                className="sc-modal-close"
                                aria-label="Cerrar editor"
                                onClick={() => setIsModalOpen(false)}
                            >
                                <span aria-hidden="true">×</span>
                            </button>

                        </header>

                        <div className="sc-modal-body">

                            <label className="sc-label">
                                Cantidad de divisiones
                            </label>

                            <div className="sc-divisions">
                                {[1, 2, 3, 4, 5, 6].map(number => (
                                    <button
                                        type="button"
                                        key={number}
                                        className={
                                            draftRow.length === number
                                                ? 'sc-active'
                                                : ''
                                        }
                                        aria-pressed={draftRow.length === number}
                                        onClick={() => changeDivisions(number)}
                                    >
                                        {number}
                                    </button>
                                ))}
                            </div>

                            <div className="sc-products-heading">
                                <div>
                                    <label className="sc-label">
                                        Distribución de postres
                                    </label>
                                    <p>
                                        Elige qué producto ocupará cada espacio.
                                    </p>
                                </div>

                                <span>{draftRow.length} espacios</span>
                            </div>

                            <div className="sc-product-grid">

                                {draftRow.map((id, position) => {
                                    const product = products.find(
                                        p => p.id === id
                                    );

                                    return (
                                        <div
                                            className="sc-product-card"
                                            key={position}
                                        >
                                            <span>
                                                Posición {position + 1}
                                            </span>

                                            <div className="sc-product-preview">
                                                {product ? (
                                                    <>
                                                        {product.image_url ? (
                                                            <img
                                                                src={product.image_url}
                                                                alt={product.name}
                                                            />
                                                        ) : (
                                                            <div className="sc-cake sc-cake-large">
                                                                <div />
                                                                <div />
                                                                <div />
                                                            </div>
                                                        )}

                                                        <strong>
                                                            {product.name}
                                                        </strong>
                                                    </>
                                                ) : (
                                                    <>
                                                        <strong className="sc-empty-plus">
                                                            +
                                                        </strong>
                                                        <small>
                                                            Espacio vacío
                                                        </small>
                                                    </>
                                                )}
                                            </div>

                                            <select
                                                aria-label={`Producto para la posición ${position + 1}`}
                                                value={id || ''}
                                                onChange={event =>
                                                    changeProduct(
                                                        position,
                                                        event.target.value
                                                    )
                                                }
                                            >
                                                <option value="">
                                                    Vacío
                                                </option>

                                                {products
                                                    .filter(item =>
                                                        availableProducts.some(
                                                            available =>
                                                                available.id === item.id
                                                        ) || item.id === id
                                                    )
                                                    .map(item => (
                                                        <option
                                                            key={item.id}
                                                            value={item.id}
                                                        >
                                                            {item.name}
                                                        </option>
                                                    ))}
                                            </select>
                                        </div>
                                    );
                                })}

                            </div>
                        </div>

                        <footer className="sc-modal-footer">
                            <button
                                type="button"
                                className="sc-cancel"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancelar
                            </button>

                            <button
                                type="button"
                                className="sc-save"
                                onClick={saveFloor}
                            >
                                Guardar piso
                            </button>
                        </footer>

                    </section>
                </div>
            )}

            <p className="sc-footer-note">
                Los cambios se reflejan en la vista previa. La carta pública
                solo se actualiza al publicar la distribución.
            </p>

        </div>
    );
}
