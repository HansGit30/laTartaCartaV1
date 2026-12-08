import { db, check } from '../../lib/supabase';
import type { ProductDraft } from '../../types/domain';

export const blank: ProductDraft = {
    name: '',
    category: 'Tortas y postres',
    description: '',
    price: '',
    stock: 0,
    active: true,
    daily: false,
    shape: 'cake-slice',
    color: '#9b6745',
    accent_color: '#f3dfbc'
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_IMAGE_DIMENSION = 1800;
const TARGET_IMAGE_SIZE = 1.5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function validateImage(file: File) {
    if (!ACCEPTED_TYPES.includes(file.type)) {
        throw new Error('Formato no permitido. Selecciona una imagen JPG, PNG o WEBP.');
    }

    if (file.size > MAX_IMAGE_SIZE) {
        throw new Error('La imagen supera el límite de 5 MB. Reduce su tamaño e inténtalo nuevamente.');
    }

    if (file.size === 0) {
        throw new Error('El archivo seleccionado está vacío.');
    }
}

function extensionFor(type: string) {
    if (type === 'image/webp') return 'webp';
    if (type === 'image/png') return 'png';
    return 'jpg';
}

function canvasToBlob(
    canvas: HTMLCanvasElement,
    type: string,
    quality: number
): Promise<Blob> {
    return new Promise((resolve, reject) => {
        canvas.toBlob(blob => {
            if (blob) resolve(blob);
            else reject(new Error('No se pudo procesar la fotografía.'));
        }, type, quality);
    });
}

async function compressImage(file: File): Promise<Blob> {
    validateImage(file);

    let bitmap: ImageBitmap;

    try {
        bitmap = await createImageBitmap(file);
    } catch {
        throw new Error('No se pudo abrir la imagen. Prueba con otro archivo JPG, PNG o WEBP.');
    }

    try {
        const scale = Math.min(
            1,
            MAX_IMAGE_DIMENSION / Math.max(bitmap.width, bitmap.height)
        );

        const width = Math.max(1, Math.round(bitmap.width * scale));
        const height = Math.max(1, Math.round(bitmap.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext('2d');
        if (!context) {
            throw new Error('El navegador no pudo preparar la fotografía.');
        }

        context.drawImage(bitmap, 0, 0, width, height);

        // WebP conserva buena calidad y suele ocupar menos espacio.
        let compressed = await canvasToBlob(canvas, 'image/webp', 0.84);

        // Si el navegador no admite WebP, utiliza JPEG como alternativa.
        if (compressed.type !== 'image/webp') {
            compressed = await canvasToBlob(canvas, 'image/jpeg', 0.86);
        }

        // Si la compresión no reduce el archivo, conserva el original.
        if (compressed.size >= file.size) {
            return file;
        }

        // Reduce progresivamente la calidad si todavía pesa demasiado.
        if (compressed.size > TARGET_IMAGE_SIZE) {
            const type = compressed.type;
            for (const quality of [0.76, 0.68, 0.60]) {
                compressed = await canvasToBlob(canvas, type, quality);
                if (compressed.size <= TARGET_IMAGE_SIZE) break;
            }
        }

        if (compressed.size > MAX_IMAGE_SIZE) {
            throw new Error('La imagen sigue siendo demasiado pesada después de comprimirla.');
        }

        return compressed;
    } finally {
        bitmap.close();
    }
}

function getBucketPath(publicUrl?: string | null): string | null {
    if (!publicUrl) return null;

    const marker = '/storage/v1/object/public/product-images/';
    const position = publicUrl.indexOf(marker);

    if (position < 0) return null;

    const encodedPath = publicUrl
        .slice(position + marker.length)
        .split('?')[0];

    try {
        return decodeURIComponent(encodedPath);
    } catch {
        return encodedPath;
    }
}

async function removeUploadedImage(path: string) {
    const result = await db.storage.from('product-images').remove([path]);
    if (result.error) {
        console.warn('No se pudo limpiar la imagen recién subida:', result.error);
    }
}

export async function saveProduct(edit: ProductDraft, file: File | null) {
    const { id, stock, daily, ...fields } = edit;

    const productData = {
        ...fields,
        price: edit.price === '' || edit.price == null
            ? null
            : Number(edit.price)
    };

    const previousImagePath = getBucketPath(edit.image_url);
    let uploadedPath: string | null = null;

    if (file) {
        const optimizedImage = await compressImage(file);
        const extension = extensionFor(optimizedImage.type || file.type);
        const path = `${crypto.randomUUID()}.${extension}`;

        check(await db.storage
            .from('product-images')
            .upload(path, optimizedImage, {
                contentType: optimizedImage.type || file.type,
                cacheControl: '31536000',
                upsert: false
            }));

        uploadedPath = path;
        productData.image_url = db.storage
            .from('product-images')
            .getPublicUrl(path).data.publicUrl;
    }

    try {
        if (id) {
            check(await db.from('products').update(productData).eq('id', id));
        } else {
            check(await db.from('products').insert(productData));
        }
    } catch (error) {
        // Si falla la actualización de la fila, no dejamos una imagen huérfana.
        if (uploadedPath) {
            await removeUploadedImage(uploadedPath);
        }
        throw error;
    }

    // La imagen anterior se elimina únicamente después de guardar la nueva URL.
    if (id && file && previousImagePath && previousImagePath !== uploadedPath) {
        const { error } = await db.storage
            .from('product-images')
            .remove([previousImagePath]);

        if (error) {
            // El producto ya quedó actualizado; un fallo de limpieza no debe
            // hacer creer que el guardado completo falló.
            console.warn('El producto se guardó, pero no se pudo eliminar la imagen anterior:', error);
        }
    }
}
