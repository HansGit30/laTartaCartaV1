import { useMemo, useState } from 'react';
import { setDaily } from './daily-menu.service';
import type { AdminState } from '../admin/useAdmin';
import type { Product } from '../../types/domain';
import './daily-menu.css';

type CategoryConfig = {
    name: string;
    type: 'Postres' | 'Bebidas' | 'Helados';
    description: string;
    tone: string;
    icon: string;
};

const CATEGORIES: CategoryConfig[] = [
    { name: 'Tortas y postres', type: 'Postres', description: 'Tortas, cheesecakes y postres', tone: 'cake', icon: '♧' },
    { name: 'Repostería', type: 'Postres', description: 'Alfajores, croissants y masas', tone: 'bakery', icon: '✳' },
    { name: 'Bebidas frías', type: 'Bebidas', description: 'Cold brew, frappés y bebidas frías', tone: 'cold', icon: '❄' },
    { name: 'Bebidas calientes', type: 'Bebidas', description: 'Café, infusiones y bebidas calientes', tone: 'hot', icon: '☕' },
    { name: 'Helados', type: 'Helados', description: 'Sabores de helados artesanales', tone: 'ice', icon: '✺' }
];

function canPublish(product: Product) {
    return product.active && product.stock > 0 && product.price !== null;
}

export default function DailyMenu({ state }: { state: AdminState }) {
    const [selectedCategory, setSelectedCategory] = useState<CategoryConfig | null>(null);
    const productsByCategory = useMemo(() => {
        return CATEGORIES.reduce<Record<string, Product[]>>((result, category) => {
            result[category.name] = state.products.filter(product => product.category === category.name);
            return result;
        }, {});
    }, [state.products]);

    const publishedCount = state.products.filter(product => product.daily).length;

    async function toggleProduct(product: Product, checked: boolean) {
        await state.run(async () => {
            await setDaily(product.id, checked);
            await state.load();
        });
    }

    return (
        <section className="daily-menu-page">
            <div className="daily-menu-heading">
                <div>
                    <span className="daily-menu-eyebrow">LA TARTA · MENÚ DIARIO</span>
                    <h2>Prepara tu carta de hoy</h2>
                    <p>Selecciona una categoría para elegir qué productos estarán disponibles en la carta 3D.</p>
                </div>
                <div className="daily-menu-total">
                    <strong>{publishedCount}</strong>
                    <span>productos publicados</span>
                </div>
            </div>

            <div className="daily-category-grid">
                {CATEGORIES.map((category, index) => {
                    const products = productsByCategory[category.name] ?? [];
                    const published = products.filter(product => product.daily).length;
                    const cover = products.find(product => product.image_url)?.image_url;
                    return (
                        <button
                            type="button"
                            key={category.name}
                            className={`daily-category-card daily-category-${category.tone} daily-category-card-${index + 1}`}
                            onClick={() => setSelectedCategory(category)}
                            aria-label={`Abrir ${category.name}`}
                        >
                            <span className="daily-category-copy">
                                <span className="daily-category-icon" aria-hidden="true">{category.icon}</span>
                                <strong>{category.name}</strong>
                                <small>{category.description}</small>
                                <span className="daily-category-count">{published} de {products.length} publicados</span>
                            </span>
                            {cover ? (
                                <img className="daily-category-photo" src={cover} alt="" />
                            ) : (
                                <span className="daily-category-art" aria-hidden="true">{category.icon}</span>
                            )}
                            <span className="daily-category-open">Ver productos <span aria-hidden="true">↗</span></span>
                        </button>
                    );
                })}
            </div>

            {selectedCategory && (
                <div className="daily-modal-backdrop" role="presentation" onMouseDown={event => {
                    if (event.target === event.currentTarget) setSelectedCategory(null);
                }}>
                    <section
                        className="daily-products-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="daily-modal-title"
                    >
                        <header className="daily-modal-header">
                            <div>
                                <span className="daily-menu-eyebrow">CONFIGURACIÓN DE CARTA</span>
                                <h2 id="daily-modal-title">{selectedCategory.name}</h2>
                                <p>Activa los productos que deseas mostrar hoy.</p>
                            </div>
                            <button className="daily-modal-close" type="button" onClick={() => setSelectedCategory(null)} aria-label="Cerrar">×</button>
                        </header>

                        <div className="daily-modal-summary">
                            <span>{(productsByCategory[selectedCategory.name] ?? []).filter(product => product.daily).length} productos seleccionados</span>
                            <span>{(productsByCategory[selectedCategory.name] ?? []).length} productos registrados</span>
                        </div>

                        <div className="daily-product-list">
                            {(productsByCategory[selectedCategory.name] ?? []).map(product => {
                                const available = canPublish(product);
                                return (
                                    <div className={`daily-product-row ${product.daily ? 'is-published' : ''}`} key={product.id}>
                                        <div className="daily-product-image">
                                            {product.image_url ? <img src={product.image_url} alt={product.name} /> : <span aria-hidden="true">{selectedCategory.icon}</span>}
                                        </div>
                                        <div className="daily-product-info">
                                            <strong>{product.name}</strong>
                                            <span>{product.price === null ? 'Precio por definir' : `S/ ${Number(product.price).toFixed(2)}`}</span>
                                            <small>{product.stock} unidades disponibles</small>
                                            {!available && !product.daily && <small className="daily-product-warning">Requiere estar activo, tener precio y stock.</small>}
                                        </div>
                                        <label className="daily-switch" aria-label={`Publicar ${product.name}`}>
                                            <input
                                                type="checkbox"
                                                checked={product.daily}
                                                disabled={state.busy || (!available && !product.daily)}
                                                onChange={event => void toggleProduct(product, event.target.checked)}
                                            />
                                            <span className="daily-switch-track" />
                                        </label>
                                    </div>
                                );
                            })}
                            {(productsByCategory[selectedCategory.name] ?? []).length === 0 && (
                                <div className="daily-empty-state">
                                    <span>{selectedCategory.icon}</span>
                                    <strong>No hay productos en esta categoría.</strong>
                                    <p>Agrega primero los productos desde el módulo Productos.</p>
                                </div>
                            )}
                        </div>

                        <footer className="daily-modal-footer">
                            <span>Los cambios se guardan automáticamente.</span>
                            <button type="button" onClick={() => setSelectedCategory(null)}>Listo</button>
                        </footer>
                    </section>
                </div>
            )}
        </section>
    );
}
