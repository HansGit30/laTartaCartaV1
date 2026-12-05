import { defineConfig, loadEnv } from 'vite';
import handler from './api/order';

export default defineConfig(({ mode }) => {

    Object.assign(
        process.env,
        loadEnv(mode, process.cwd(), 'VITE_')
    );

    return {
        build: {
            rollupOptions: {
                input: {
                    admin: 'index.html',
                    carta: 'carta.html'
                }
            }
        },

        plugins: [
            {
                name: 'local-order',

                configureServer(server) {

                    // Ruta de la carta 3D sin .html
                    server.middlewares.use((req, res, next) => {

                        const [pathname, query] =
                            (req.url || '').split('?');

                        if (pathname === '/carta' || pathname === '/carta/') {
                            req.url = '/carta.html' +
                                (query ? `?${query}` : '');
                        }

                        next();
                    });

                    // API local de pedidos
                    server.middlewares.use(
                        '/api/order',
                        async (req, res) => {

                            try {
                                let raw = '';

                                for await (const chunk of req) {
                                    raw += chunk;
                                }

                                const body = JSON.parse(raw || '{}');

                                const response = {
                                    status(n: number) {
                                        res.statusCode = n;
                                        return response;
                                    },

                                    json(x: unknown) {
                                        res.setHeader(
                                            'Content-Type',
                                            'application/json'
                                        );

                                        res.end(JSON.stringify(x));
                                    }
                                };

                                await handler(
                                    { method: req.method, body },
                                    response
                                );

                            } catch {
                                res.statusCode = 400;
                                res.end('{}');
                            }
                        }
                    );
                }
            }
        ]
    };
});