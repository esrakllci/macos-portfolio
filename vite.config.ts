import { svelte } from '@sveltejs/vite-plugin-svelte';
import UnpluginIcons from 'unplugin-icons/vite';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import { VitePWA } from 'vite-plugin-pwa';
import { browserslistToTargets } from 'lightningcss';
import browserslist from 'browserslist';

import { prefetch } from './prefetch-plugin';

export default defineConfig({
	plugins: [
		svelte(),
		prefetch(),

		UnpluginIcons({ autoInstall: true, compiler: 'svelte' }),
		VitePWA({
			includeAssets: [
				'robots.txt',
				'profile/avatar.jpg',
				'cursors/(normal|link|text|help)-select.svg',
				'**/*.mp3',
			],
			manifest: {
				name: 'Esra Kelleci - macOS Desktop Simulator',
				short_name: 'macOS Simulator',
				theme_color: '#ffffff',
				description: 'Interactive macOS Desktop Simulator and Portfolio. Experience authentic macOS interface in your browser with working apps, dock, and desktop.',
				icons: [
					{
						src: 'profile/avatar.jpg',
						sizes: '72x72',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '96x96',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '128x128',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '144x144',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '152x152',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '192x192',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '384x384',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '512x512',
						type: 'image/jpeg',
					},
					{
						src: 'profile/avatar.jpg',
						sizes: '512x512',
						type: 'image/jpeg',
						purpose: 'any maskable',
					},
				],
			},
		}),
		imagetools({}),
	],
	resolve: {
		alias: {
			'🍎': new URL('./src/', import.meta.url).pathname,
		},
	},
	build: {
		minify: 'terser',
		cssMinify: 'lightningcss',
	},
	css: {
		transformer: 'lightningcss',
		lightningcss: {
			targets: browserslistToTargets(browserslist('defaults, not IE 11, not IE_Mob 11, not dead')),
		},
	},
});
