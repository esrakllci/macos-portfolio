<script lang="ts">
	import SystemDialog from '🍎/components/SystemUI/SystemDialog.svelte';
	import { apps_config } from '🍎/configs/apps/apps-config.ts';
	import { apps } from '🍎/state/apps.svelte.ts';

	let force_quit_dialog = $state<SystemDialog>();

	export function show() {
		force_quit_dialog?.open();
	}

	export function hide() {
		force_quit_dialog?.close();
	}

	function forceQuitApp(appId: string) {
		apps.open[appId as keyof typeof apps.open] = false;
		if (apps.active === appId) {
			apps.active = null;
		}
	}

	const openApps = $derived.by(() => {
		return Object.entries(apps.open)
			.filter(([_, isOpen]) => isOpen)
			.map(([appId]) => {
				const appConfig = apps_config[appId as keyof typeof apps_config];
				return {
					id: appId,
					title: appConfig?.title || appId,
					icon: '/app-icons/finder/256.webp', // Default icon since apps don't have icon property
				};
			});
	});
</script>

<SystemDialog bind:this={force_quit_dialog}>
	<section class="force-quit-section">
		<h3>Force Quit Applications</h3>
		<p>Select an application to force quit:</p>

		<div class="app-list">
			{#if openApps.length === 0}
				<div class="no-apps">No applications are currently running</div>
			{:else}
				{#each openApps as app (app.id)}
					<div class="app-item">
						<div class="app-info">
							<img src={app.icon} alt={app.title} width="32" height="32" />
							<span class="app-name">{app.title}</span>
						</div>
						<button class="force-quit-btn" onclick={() => forceQuitApp(app.id)}>
							Force Quit
						</button>
					</div>
				{/each}
			{/if}
		</div>

		<div class="buttons">
			<button onclick={hide}>Cancel</button>
		</div>
	</section>
</SystemDialog>

<style>
	.force-quit-section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 1.5rem;
		width: 28rem;
		color: var(--system-color-dark);
	}

	.force-quit-section h3 {
		font-size: 1.2rem;
		font-weight: 600;
		margin: 0;
		text-align: center;
	}

	.force-quit-section p {
		margin: 0;
		font-size: 0.9rem;
		opacity: 0.8;
		text-align: center;
	}

	.app-list {
		max-height: 250px;
		overflow-y: auto;
		border: 1px solid rgba(0, 0, 0, 0.1);
		border-radius: 8px;
		background: rgba(0, 0, 0, 0.02);
	}

	.no-apps {
		padding: 2rem;
		text-align: center;
		color: var(--system-color-dark);
		opacity: 0.6;
		font-style: italic;
	}

	.app-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.75rem 1rem;
		border-bottom: 1px solid rgba(0, 0, 0, 0.05);
	}

	.app-item:last-child {
		border-bottom: none;
	}

	.app-info {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.app-info img {
		border-radius: 4px;
	}

	.app-name {
		font-weight: 500;
		color: var(--system-color-dark);
	}

	.force-quit-btn {
		background: #ff3b30;
		color: white;
		border: none;
		padding: 0.4rem 0.8rem;
		border-radius: 4px;
		font-size: 0.8rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.force-quit-btn:hover {
		background: #d70015;
	}

	.buttons {
		display: flex;
		justify-content: center;
		margin-top: 0.5rem;
	}

	.buttons button {
		background: var(--system-color-primary);
		color: var(--system-color-primary-contrast);
		border: none;
		padding: 0.5rem 1.5rem;
		border-radius: 0.5rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.buttons button:hover {
		background: hsla(var(--system-color-primary-hsl), 0.8);
	}
</style>
