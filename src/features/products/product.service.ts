import { db, check } from '../../lib/supabase';
import type { ProductDraft } from '../../types/domain';
export const blank: ProductDraft = { name: '', category: 'Tortas y postres', description: '', price: '', stock: 0, active: true, daily: false, shape: 'cake-slice', color: '#9b6745', accent_color: '#f3dfbc' };
export async function saveProduct(edit: ProductDraft, file: File | null) { const {id, stock, daily, ...fields} = edit; const p = { ...fields, price: edit.price === '' || edit.price == null ? null : Number(edit.price) }; if (file) {
    const path = crypto.randomUUID() + '.' + file.name.split('.').pop();
    check(await db.storage.from('product-images').upload(path, file));
    p.image_url = db.storage.from('product-images').getPublicUrl(path).data.publicUrl;
} if (id) check(await db.from('products').update(p).eq('id',id)); else check(await db.from('products').insert(p)); }
