
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';

const esc = (...n) => Buffer.from(n);

const safe = s =>
    String(s ?? '').replace(/[\x00-\x1f\x7f]/g, ' ');

const cash = n =>
    'S/ ' + Number(n).toFixed(2);

const xml = s =>
    safe(s)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');

export async function ticket(o, copy = false) {

    const width = config.dots;
    const lines = [];

    const add = (
        s,
        size = 23,
        bold = false,
        center = false
    ) => {

        const max = Math.floor(
            (width - 32) / (size * .62)
        );

        let t = safe(s);

        while (t.length > max) {

            let k = t.lastIndexOf(' ', max);

            if (k < 1) k = max;

            lines.push([
                t.slice(0, k),
                size,
                bold,
                center
            ]);

            t = t.slice(k).trimStart();
        }

        lines.push([t, size, bold, center]);
    };

    const date = new Date(o.created_at);

    // ENCABEZADO

    add('LA TARTA', 36, true, true);

    add(
        copy
            ? 'NOTA DE VENTA - COPIA'
            : 'NOTA DE VENTA',
        26,
        true,
        true
    );

    add('--------------------------------');

    // INFORMACIÓN DEL CLIENTE

    add(
        'Fecha: ' +
        date.toLocaleDateString('es-PE', {
            timeZone: 'America/Lima'
        })
    );

    add(
        'Hora: ' +
        date.toLocaleTimeString('es-PE', {
            timeZone: 'America/Lima',
            hour: '2-digit',
            minute: '2-digit'
        })
    );

    add(
        'Cliente: ' +
        (o.customer_name || 'No registrado')
    );

    add(
        'Método de pago: ' +
        (o.payment_method || 'No registrado')
    );

    if (o.delivery_type) {
        add('Entrega: ' + o.delivery_type);
    }

    add('--------------------------------');

    // PRODUCTOS

    add('DETALLE DE COMPRA', 24, true);

    for (const x of o.items) {

        add(x.name, 25, true);

        add(
            `${x.qty} x ${cash(x.price)} = ` +
            cash(x.qty * x.price)
        );
    }

    add('--------------------------------');

    // TOTAL

    add(
        'TOTAL ' + cash(o.total),
        34,
        true
    );

    add('--------------------------------');

    add(
        '¡Gracias por tu compra!',
        25,
        true,
        true
    );

    // GENERACIÓN DEL DOCUMENTO

    let y = 10;

    const text = lines.map(
        ([s, z, b, c]) => {

            y += z + 8;

            return `
                <text
                    x="${c ? width / 2 : 16}"
                    y="${y}"
                    font-size="${z}"
                    font-weight="${b ? 'bold' : 'normal'}"
                    text-anchor="${c ? 'middle' : 'start'}"
                >${xml(s)}</text>
            `;
        }
    ).join('');

    const svg = Buffer.from(`
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="${width}"
            height="${y + 20}"
        >
            <rect
                width="100%"
                height="100%"
                fill="white"
            />

            <g
                font-family="sans-serif"
                fill="black"
            >
                ${text}
            </g>
        </svg>
    `);

    // INICIALIZAR IMPRESORA

    const parts = [
        esc(27, 64, 27, 97, 1)
    ];

    // LOGO ORIGINAL

    const logo = fileURLToPath(
        new URL(
            'assets/logo-ticket.png',
            import.meta.url
        )
    );

    if (existsSync(logo)) {

        parts.push(
            await raster(
                sharp(logo)
                    .resize({
                        width: 240,
                        height: 180,
                        fit: 'inside'
                    })
                    .flatten({
                        background: 'white'
                    })
            )
        );
    }

    // IMPRIMIR Y CORTAR PAPEL

    parts.push(
        await raster(sharp(svg)),
        esc(10, 10, 10, 29, 86, 66, 0)
    );

    return Buffer.concat(parts);
}

async function raster(img) {

    const { data, info } = await img
        .greyscale()
        .raw()
        .toBuffer({
            resolveWithObject: true
        });

    const w = Math.ceil(info.width / 8);
    const h = info.height;

    const b = Buffer.alloc(w * h);

    for (let y = 0; y < h; y++) {

        for (let x = 0; x < info.width; x++) {

            if (
                data[
                    (y * info.width + x) *
                    info.channels
                ] < 160
            ) {
                b[y * w + (x >> 3)] |=
                    128 >> (x % 8);
            }
        }
    }

    return Buffer.concat([
        esc(
            29, 118, 48, 0,
            w & 255,
            w >> 8,
            h & 255,
            h >> 8
        ),
        b,
        esc(10)
    ]);
}
