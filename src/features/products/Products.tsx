
import { money } from '../../lib/money';
import type { AdminState } from '../admin/useAdmin';
import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { ProductDraft } from '../../types/domain';
import { blank, saveProduct } from './product.service';
import './products.css';
import './product-image.css';

type ProductType = 'Postres' | 'Bebidas' | 'Helados';

const types: ProductType[] = [
    'Postres',
    'Bebidas',
    'Helados'
];

const categories: Record<ProductType, string[]> = {
    Postres: ['Tortas y postres', 'Repostería'],
    Bebidas: ['Bebidas frías', 'Bebidas calientes'],
    Helados: ['Helados']
};

const icons: Record<ProductType, string> = {
    Postres: 'M3 10h18v11H3z M3 10l9-7 9 7 M3 15h18',
    Bebidas: 'M5 7h14l-2 14H7z M4 7h16 M12 7l3-5',
    Helados: 'M7 12l5 10 5-10 M6 12h12a6 6 0 1 0-12 0'
};

function TypeIcon({ type }: { type: ProductType }) {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={icons[type]} />
        </svg>
    );
}

export default function Products({
    state
}: {
    state: AdminState;
}) {

    const { products, Q, busy, run, load } = state;

    const [type, setType] =
        useState<ProductType>('Postres');

    const [query, setQuery] = useState('');

    const [edit, E] =
        useState<ProductDraft | null>(null);

    const [file, F] =
        useState<File | null>(null);

    const [fileError, setFileError] = useState('');

    const previewUrl = useMemo(
        () => file ? URL.createObjectURL(file) : null,
        [file]
    );

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    const [editType, setEditType] =
        useState<ProductType>('Postres');

    const filtered = products.filter(p =>
        categories[type].includes(p.category) &&
        p.name.toLowerCase().includes(
            query.trim().toLowerCase()
        )
    );

    function newProduct() {

        setEditType(type);

        E({
            ...blank,
            category: categories[type][0],
            shape: type === 'Postres'
                ? 'cake-slice'
                : 'cup-dessert'
        });

        F(null);
        setFileError('');
    }

    function closeEditor() {
        if (busy) return;
        E(null);
        F(null);
        setFileError('');
    }

    async function save(e: FormEvent) {

        e.preventDefault();

        if (!edit) return;

        await run(async () => {

            await saveProduct(edit, file);

            E(null);
            F(null);
            setFileError('');

            await load();

            Q('Producto guardado');

        });
    }

    return (
        <div className="products-page">

            {/* BUSCADOR Y NUEVO PRODUCTO */}

            <div className="products-toolbar">

                <div className="products-search">

                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-4-4" />
                    </svg>

                    <input
                        type="search"
                        placeholder="Buscar producto..."
                        aria-label="Buscar producto"
                        value={query}
                        onChange={e =>
                            setQuery(e.target.value)
                        }
                    />

                </div>

                <button
                    type="button"
                    className="products-add"
                    onClick={newProduct}
                    aria-label="Nuevo producto"
                    disabled={busy}
                >
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                </button>

            </div>

            {/* TIPO DE PRODUCTO */}

            <section className="product-types-section">

                <h3>Tipo de producto</h3>

                <div className="product-types">

                    {types.map(t => (

                        <button
                            type="button"
                            key={t}
                            aria-pressed={type === t}
                            className={`product-type ${
                                type === t ? 'selected' : ''
                            }`}
                            onClick={() => setType(t)}
                        >

                            <span>{t}</span>

                            <TypeIcon type={t} />

                        </button>

                    ))}

                </div>

            </section>

            {/* ENCABEZADO DEL LISTADO */}

            <div className="products-list-header">

                <h3>{type}</h3>

                <small>
                    {filtered.length} productos
                </small>

            </div>

            {/* TARJETAS DE PRODUCTOS */}

            <div className="product-card-grid">

                {filtered.map(p => (

                    <article
                        className="product-card"
                        key={p.id}
                    >

                        <div className="product-card-image">

                            {p.image_url ? (

                                <img
                                    src={p.image_url}
                                    alt={p.name}
                                    loading="lazy"
                                />

                            ) : (

                                <div className="product-placeholder">
                                    <TypeIcon type={type} />
                                </div>

                            )}

                        </div>

                        <div className="product-card-body">

                            <small className="product-category">
                                {p.category}
                            </small>

                            <h4>{p.name}</h4>

                            <span className={`product-status ${
                                p.active ? 'active' : 'inactive'
                            }`}>
                                <i />
                                {p.active ? 'Activo' : 'Inactivo'}
                            </span>

                            <div className="product-card-footer">

                                <strong>
                                    {money(p.price)}
                                </strong>

                                <button
                                    type="button"
                                    className="product-edit"
                                    aria-label={`Editar ${p.name}`}
                                    onClick={() => {
                                        setEditType(type);
                                        E({ ...p });
                                        F(null);
                                    }}
                                >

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
                                        <path d="m16 3 5 5-12 12-6 1 1-6z" />
                                        <path d="m13 6 5 5" />
                                    </svg>

                                </button>

                            </div>

                        </div>

                    </article>

                ))}

            </div>

            {filtered.length === 0 && (
                <div className="products-empty">
                    No se encontraron productos.
                </div>
            )}

            {/* MODAL DE REGISTRO Y EDICIÓN */}

            {edit && (

                <div
                    className="product-modal-overlay"
                    onClick={closeEditor}
                >

                    <div
                        className="product-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="product-modal-title"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="product-modal-header">

                            <h3 id="product-modal-title">
                                {edit.id
                                    ? 'Editar producto'
                                    : 'Nuevo producto'}
                            </h3>

                            <button
                                type="button"
                                onClick={closeEditor}
                                aria-label="Cerrar"
                                disabled={busy}
                            >
                                ×
                            </button>

                        </div>

                        <form
                            className="product-form"
                            onSubmit={save}
                        >

                            <div className="product-form-body">

                                <label>
                                    Nombre

                                    <input
                                        required
                                        value={edit.name}
                                        onChange={e =>
                                            E({
                                                ...edit,
                                                name: e.target.value
                                            })
                                        }
                                    />
                                </label>

                                <label>
                                    Tipo de producto

                                    <select
                                        value={editType}
                                        onChange={e => {

                                            const next =
                                                e.target.value as ProductType;

                                            setEditType(next);

                                            E({
                                                ...edit,
                                                category: categories[next][0]
                                            });

                                        }}
                                    >
                                        {types.map(t => (
                                            <option key={t}>
                                                {t}
                                            </option>
                                        ))}
                                    </select>

                                </label>

                                <label>
                                    Categoría

                                    <select
                                        value={edit.category}
                                        onChange={e =>
                                            E({
                                                ...edit,
                                                category: e.target.value
                                            })
                                        }
                                    >

                                        {categories[editType].map(c => (
                                            <option key={c}>
                                                {c}
                                            </option>
                                        ))}

                                    </select>

                                </label>

                                <label>
                                    Descripción

                                    <textarea
                                        rows={3}
                                        value={edit.description ?? ''}
                                        onChange={e =>
                                            E({
                                                ...edit,
                                                description: e.target.value
                                            })
                                        }
                                    />

                                </label>

                                <label>
                                    Precio S/

                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        required
                                        value={String(edit.price ?? '')}
                                        onChange={e =>
                                            E({
                                                ...edit,
                                                price: Number(e.target.value)
                                            })
                                        }
                                    />

                                </label>

                                <label>
                                    Fotografía

                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={e => {
                                            const selected = e.target.files?.[0] ?? null;
                                            setFileError('');

                                            if (!selected) {
                                                F(null);
                                                return;
                                            }

                                            const allowed = [
                                                'image/jpeg',
                                                'image/png',
                                                'image/webp'
                                            ];

                                            if (!allowed.includes(selected.type)) {
                                                F(null);
                                                setFileError('Formato no permitido. Usa JPG, PNG o WEBP.');
                                                e.target.value = '';
                                                return;
                                            }

                                            if (selected.size > 5 * 1024 * 1024) {
                                                F(null);
                                                setFileError('La imagen supera el límite de 5 MB.');
                                                e.target.value = '';
                                                return;
                                            }

                                            F(selected);
                                        }}
                                    />

                                    <small className="product-image-hint">
                                        JPG, PNG o WEBP · Máximo 5 MB. La imagen se optimizará al guardar.
                                    </small>
                                </label>

                                {fileError && (
                                    <p className="product-image-error" role="alert">
                                        {fileError}
                                    </p>
                                )}

                                {(previewUrl || edit.image_url) && (
                                    <img
                                        className="product-form-preview"
                                        src={previewUrl || edit.image_url || ''}
                                        alt={file ? 'Vista previa de la nueva fotografía' : 'Fotografía actual'}
                                    />
                                )}

                                <label>
                                    Modelo base 3D

                                    <select
                                        value={edit.shape}
                                        onChange={e =>
                                            E({
                                                ...edit,
                                                shape: e.target.value
                                            })
                                        }
                                    >

                                        {[
                                            'cake-slice',
                                            'cup-dessert',
                                            'roll-cake',
                                            'dome-cake',
                                            'brownie-box',
                                            'millefeuille',
                                            'alfajor'
                                        ].map(x => (
                                            <option key={x}>
                                                {x}
                                            </option>
                                        ))}

                                    </select>

                                </label>

                                <div className="product-color-fields">

                                    <label>
                                        Color principal

                                        <input
                                            type="color"
                                            value={String(edit.color)}
                                            onChange={e =>
                                                E({
                                                    ...edit,
                                                    color: e.target.value
                                                })
                                            }
                                        />
                                    </label>

                                    <label>
                                        Color secundario

                                        <input
                                            type="color"
                                            value={String(edit.accent_color)}
                                            onChange={e =>
                                                E({
                                                    ...edit,
                                                    accent_color: e.target.value
                                                })
                                            }
                                        />
                                    </label>

                                </div>

                                <label className="product-active-field">

                                    <input
                                        type="checkbox"
                                        checked={edit.active}
                                        onChange={e =>
                                            E({
                                                ...edit,
                                                active: e.target.checked
                                            })
                                        }
                                    />

                                    Producto activo

                                </label>

                            </div>

                            <div className="product-modal-footer">

                                <button
                                    type="button"
                                    className="product-cancel"
                                    onClick={closeEditor}
                                    disabled={busy}
                                >
                                    Cancelar
                                </button>

                                <button
                                    type="submit"
                                    className="product-save"
                                    disabled={busy || !!fileError}
                                >
                                    {busy
                                        ? 'Guardando...'
                                        : 'Guardar producto'}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}
