import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
    ],
    server: {
		// Which IP addresses the server should listen on.
		// 0.0.0.0 or true: listen on all network interfaces and addresses.
		// can also be set via the CLI --host 0.0.0.0 or --host.
		// It will also set the hrm.host to the same value if it is not already set.
		host: '0.0.0.0', // Listen on all network interfaces

		// Vite allowed hostnames to respond to.
		// - All IP addresses localhost and domains under .localhost
		//   are allowed by default.
		allowedHosts : [ '.internal', 'localhost' ],

		// HMR (hot module replacement)
		hmr: {
			// host: what host is used in the browser requests.
			host: 'breeze.internal',
		},

		// CORS header true: allows any website to send requests to your dev server.
		cors: true, // Enable CORS for development.
    },
});
