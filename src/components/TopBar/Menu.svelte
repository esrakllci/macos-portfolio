<script lang="ts">
	import AboutThisMac from '🍎/components/SystemUI/AboutThisMac.svelte';
	import ForceQuit from '🍎/components/SystemUI/ForceQuit.svelte';
	import PowerDialog from '🍎/components/SystemUI/PowerDialog.svelte';
	import SystemPreferences from '🍎/components/SystemUI/SystemPreferences.svelte';
	import { menubar_state } from '🍎/state/menubar.svelte.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	const { menu }: { menu: any } = $props();

	let aboutThisMac: AboutThisMac;
	let forceQuit: ForceQuit;
	let restartDialog: PowerDialog;
	let shutdownDialog: PowerDialog;
	let systemPreferences: SystemPreferences;

	function handleMenuClick(menuItemId: string, menuItem: any) {
		// Menüyü kapat
		menubar_state.active = '';

		// Fonksiyonu çalıştır
		if (menuItem.action) {
			menuItem.action();
		} else {
			// Varsayılan action'lar
			handleDefaultAction(menuItemId);
		}
	}

	function handleDefaultAction(menuItemId: string) {
		switch (menuItemId) {
			case 'sleep':
				handleSleep();
				break;
			case 'restart':
				handleRestart();
				break;
			case 'shutdown':
				handleShutdown();
				break;
			case 'lock-screen':
				handleLockScreen();
				break;
			case 'logout':
				handleLogout();
				break;
			case 'about-this-mac':
				handleAboutThisMac();
				break;
			case 'force-quit':
				handleForceQuit();
				break;
			case 'system-preferences':
				handleSystemPreferences();
				break;
			default:
				console.log(`Menu item clicked: ${menuItemId}`);
		}
	}

	function handleSleep() {
		// Ekranı karart ve uyku simülasyonu - seçili wallpaper ile
		const overlay = document.createElement('div');
		overlay.style.cssText = `
			position: fixed;
			top: 0;
			left: 0;
			width: 100vw;
			height: 100vh;
			background-image: url(${preferences.wallpaper.image});
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			z-index: 99999;
			cursor: pointer;
			display: flex;
			align-items: center;
			justify-content: center;
			color: white;
			font-size: 24px;
			font-family: -apple-system, BlinkMacSystemFont, sans-serif;
		`;

		// Karanlık overlay ekle
		overlay.innerHTML = `
			<div style="
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				background: rgba(0, 0, 0, 0.7);
				backdrop-filter: blur(20px);
			"></div>
			<div style="
				position: relative;
				z-index: 1;
				text-align: center;
				text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
			">
				<div style="margin-bottom: 20px;">
					<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
					</svg>
				</div>
				<div style="font-size: 18px; font-weight: 300; opacity: 0.9;">Click to wake up...</div>
			</div>
		`;

		overlay.onclick = () => overlay.remove();
		document.body.appendChild(overlay);
	}

	function handleRestart() {
		restartDialog?.show();
	}

	function handleShutdown() {
		shutdownDialog?.show();
	}

	function handleLockScreen() {
		// Lock screen simülasyonu - seçili wallpaper ile
		const overlay = document.createElement('div');
		overlay.style.cssText = `
			position: fixed;
			top: 0;
			left: 0;
			width: 100vw;
			height: 100vh;
			background-image: url(${preferences.wallpaper.image});
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			z-index: 99999;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			color: white;
			font-family: -apple-system, BlinkMacSystemFont, sans-serif;
			cursor: pointer;
		`;

		overlay.innerHTML = `
			<div style="
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				background: rgba(0, 0, 0, 0.4);
				backdrop-filter: blur(20px);
			"></div>
			<div style="
				position: relative;
				z-index: 1;
				text-align: center;
				text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
			">
				<div style="margin-bottom: 20px;">
					<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
						<circle cx="12" cy="16" r="1"/>
						<path d="M7 11V7a5 5 0 0 1 10 0v4"/>
					</svg>
				</div>
				<h2 style="font-size: 24px; margin-bottom: 10px; font-weight: 300;">Screen Locked</h2>
				<p style="font-size: 16px; opacity: 0.8; font-weight: 300;">Click to unlock</p>
			</div>
		`;

		overlay.onclick = () => overlay.remove();
		document.body.appendChild(overlay);
	}

	function handleLogout() {
		// Logout confirmation overlay - seçili wallpaper ile
		const overlay = document.createElement('div');
		overlay.style.cssText = `
			position: fixed;
			top: 0;
			left: 0;
			width: 100vw;
			height: 100vh;
			background-image: url(${preferences.wallpaper.image});
			background-size: cover;
			background-position: center;
			background-repeat: no-repeat;
			z-index: 99999;
			display: flex;
			align-items: center;
			justify-content: center;
			color: white;
			font-family: -apple-system, BlinkMacSystemFont, sans-serif;
		`;

		overlay.innerHTML = `
			<div style="
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				background: rgba(0, 0, 0, 0.6);
				backdrop-filter: blur(20px);
			"></div>
			<div style="
				position: relative;
				z-index: 1;
				background: rgba(255, 255, 255, 0.15);
				backdrop-filter: blur(20px);
				border: 1px solid rgba(255, 255, 255, 0.2);
				border-radius: 16px;
				padding: 30px;
				text-align: center;
				max-width: 400px;
				margin: 0 20px;
				text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
			">
				<div style="margin-bottom: 20px;">
					<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
						<polyline points="16,17 21,12 16,7"/>
						<line x1="21" y1="12" x2="9" y2="12"/>
					</svg>
				</div>
				<h3 style="font-size: 24px; margin-bottom: 15px; font-weight: 300;">Log Out</h3>
				<p style="font-size: 16px; margin-bottom: 25px; opacity: 0.9; font-weight: 300;">Are you sure you want to log out?</p>
				<div style="display: flex; gap: 15px; justify-content: center;">
					<button onclick="this.closest('.logout-overlay').remove()" class="logout-cancel-btn">Cancel</button>
					<button onclick="window.location.href = '/'" class="logout-confirm-btn">Log Out</button>
				</div>
			</div>
		`;

		overlay.className = 'logout-overlay';
		document.body.appendChild(overlay);
	}

	function handleAboutThisMac() {
		aboutThisMac?.show();
	}

	function handleForceQuit() {
		forceQuit?.show();
	}

	function handleSystemPreferences() {
		systemPreferences?.show();
	}

	function performRestart() {
		// macOS benzeri restart animasyonu
		const overlay = document.createElement('div');
		overlay.style.cssText = `
			position: fixed;
			top: 0;
			left: 0;
			width: 100vw;
			height: 100vh;
			background: #000;
			z-index: 99999;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			color: white;
			font-family: -apple-system, BlinkMacSystemFont, sans-serif;
		`;

		// Loading spinner ve mesaj
		overlay.innerHTML = `
			<div style="margin-bottom: 20px;">
				<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
					<path d="M23 4v6h-6"/>
					<path d="M1 20v-6h6"/>
					<path d="m3.51 9a9 9 0 0 1 14.85-3.36L23 10"/>
					<path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
				</svg>
			</div>
			<div style="font-size: 18px; font-weight: 400;">Restarting...</div>
		`;

		// CSS animasyon ekle
		const style = document.createElement('style');
		style.textContent = `
			@keyframes spin {
				from { transform: rotate(0deg); }
				to { transform: rotate(360deg); }
			}
		`;
		document.head.appendChild(style);
		document.body.appendChild(overlay);

		// 2 saniye sonra sayfayı yenile
		setTimeout(() => {
			window.location.reload();
		}, 2000);
	}

	function performShutdown() {
		// macOS benzeri shutdown animasyonu
		const overlay = document.createElement('div');
		overlay.style.cssText = `
			position: fixed;
			top: 0;
			left: 0;
			width: 100vw;
			height: 100vh;
			background: #000;
			z-index: 99999;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			color: white;
			font-family: -apple-system, BlinkMacSystemFont, sans-serif;
			transition: all 0.5s ease;
		`;

		overlay.innerHTML = `
			<div style="margin-bottom: 20px;">
				<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/>
					<line x1="12" y1="2" x2="12" y2="12"/>
				</svg>
			</div>
			<div style="font-size: 18px; font-weight: 400;">Shutting down...</div>
		`;

		document.body.appendChild(overlay);

		// 3 saniye sonra sadece siyah ekran bırak
		setTimeout(() => {
			overlay.innerHTML = `
				<div style="text-align: center; opacity: 0.3;">
					<div style="font-size: 14px; margin-bottom: 10px;">System Shutdown</div>
					<div style="font-size: 12px; opacity: 0.7;">Click anywhere to restart</div>
				</div>
			`;

			// Tıklama ile yeniden başlatma
			overlay.onclick = () => {
				// Spin animasyonu için CSS ekle
				if (!document.getElementById('spin-animation')) {
					const style = document.createElement('style');
					style.id = 'spin-animation';
					style.textContent = `
						@keyframes spin {
							from { transform: rotate(0deg); }
							to { transform: rotate(360deg); }
						}
					`;
					document.head.appendChild(style);
				}

				overlay.innerHTML = `
					<div style="margin-bottom: 20px;">
						<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
							<path d="M23 4v6h-6"/>
							<path d="M1 20v-6h6"/>
							<path d="m3.51 9a9 9 0 0 1 14.85-3.36L23 10"/>
							<path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
						</svg>
					</div>
					<div style="font-size: 18px; font-weight: 400;">Starting up...</div>
				`;

				setTimeout(() => {
					overlay.remove();
				}, 2000);
			};
		}, 3000);
	}
</script>

<section class="container" class:dark={preferences.theme.scheme === 'dark'}>
	{#each Object.entries(menu) as Array<[any, any]> as [menuItemId, val]}
		<button
			class="menu-item"
			disabled={val.disabled}
			onclick={() => !val.disabled && handleMenuClick(menuItemId, val)}
		>
			{val.title}
		</button>
		{#if val.breakAfter}
			<div class="divider"></div>
		{/if}
	{/each}
</section>

<AboutThisMac bind:this={aboutThisMac} />
<ForceQuit bind:this={forceQuit} />
<SystemPreferences bind:this={systemPreferences} />
<PowerDialog
	bind:this={restartDialog}
	type="restart"
	onConfirm={performRestart}
	onCancel={() => {}}
/>
<PowerDialog
	bind:this={shutdownDialog}
	type="shutdown"
	onConfirm={performShutdown}
	onCancel={() => {}}
/>

<style>
	.container {
		--additional-shadow: 0 0 0 0 white;
		display: block;

		min-width: 16rem;

		padding: 0.5rem;

		position: relative;

		-webkit-font-smoothing: antialiased;
		user-select: none;

		background-color: hsla(var(--system-color-light-hsl), 0.3);

		border-radius: 0.5rem;

		box-shadow:
			hsla(0, 0%, 0%, 0.3) 0px 0px 11px 0px,
			var(--additional-shadow);

		&.dark {
			--additional-shadow:
				inset 0 0 0 0.9px hsla(var(--system-color-dark-hsl), 0.3),
				0 0 0 1.2px hsla(var(--system-color-light-hsl), 0.3);

			&::before {
				transform: scale(0.99);
			}
		}

		&::before {
			content: '';

			width: 100%;
			height: 100%;

			border-radius: inherit;

			position: absolute;
			left: 0;
			top: 0;

			transform: scale(0.996);

			z-index: -1;
			backdrop-filter: blur(15px);
		}

		* {
			-webkit-font-smoothing: antialiased;
		}
	}

	.menu-item {
		--alpha: 1;

		display: flex;
		justify-content: flex-start;

		width: 100%;

		padding: 0.3rem 0.4rem;
		margin: 0.2rem 0;

		letter-spacing: 0.4px;
		font-weight: 400;
		font-size: 0.9rem;

		border-radius: 0.3rem;

		backface-visibility: hidden;
		transition: none;

		color: hsla(var(--system-color-dark-hsl), var(--alpha));

		&:disabled {
			--alpha: 0.5;
		}

		&:not(:disabled) {
			&:hover,
			&:focus-visible {
				background-color: var(--system-color-primary);
				color: var(--system-color-primary-contrast);
			}
		}
	}

	.divider {
		width: 100%;
		height: 0.2px;

		background-color: hsla(var(--system-color-dark-hsl), 0.2);

		margin: 2px 0;
	}

	/* Logout modal button styles */
	:global(.logout-cancel-btn) {
		background: rgba(255, 255, 255, 0.2) !important;
		border: 1px solid rgba(255, 255, 255, 0.3) !important;
		border-radius: 8px !important;
		padding: 10px 20px !important;
		color: white !important;
		cursor: pointer !important;
		font-family: inherit !important;
		font-size: 14px !important;
		font-weight: 500 !important;
		backdrop-filter: blur(10px) !important;
		transition: all 0.2s ease !important;
	}

	:global(.logout-cancel-btn:hover) {
		background: rgba(255, 255, 255, 0.3) !important;
		border-color: rgba(255, 255, 255, 0.4) !important;
	}

	:global(.logout-confirm-btn) {
		background: var(--system-color-primary) !important;
		border: none !important;
		border-radius: 8px !important;
		padding: 10px 20px !important;
		color: var(--system-color-primary-contrast) !important;
		cursor: pointer !important;
		font-family: inherit !important;
		font-size: 14px !important;
		font-weight: 500 !important;
		backdrop-filter: blur(10px) !important;
		transition: all 0.2s ease !important;
	}

	:global(.logout-confirm-btn:hover) {
		background: hsla(var(--system-color-primary-hsl), 0.8) !important;
		transform: translateY(-1px) !important;
	}
</style>
