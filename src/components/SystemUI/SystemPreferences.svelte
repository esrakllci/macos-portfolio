<script lang="ts">
	import SystemDialog from '🍎/components/SystemUI/SystemDialog.svelte';
	import { colors } from '🍎/configs/theme/colors.config.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	let preferences_dialog = $state<SystemDialog>();

	export function show() {
		preferences_dialog?.open();
	}

	export function hide() {
		preferences_dialog?.close();
	}

	function toggleTheme() {
		preferences.theme.scheme = preferences.theme.scheme === 'dark' ? 'light' : 'dark';
	}

	function toggleMotion() {
		preferences.reduced_motion = !preferences.reduced_motion;
	}

	function setSystemColor(colorId: keyof typeof colors) {
		preferences.theme.primaryColor = colorId;
	}
</script>

<SystemDialog bind:this={preferences_dialog}>
	<section class="system-preferences-section">
		<div class="preferences-header">
			<img
				width="64"
				height="64"
				src="/app-icons/wallpapers/256.webp"
				alt="System Preferences"
				draggable="false"
			/>
			<h2>System Preferences</h2>
		</div>

		<div class="preferences-content">
			<!-- Appearance Settings -->
			<div class="preference-group">
				<h3>Appearance</h3>
				<div class="preference-item">
					<span class="preference-label">Theme</span>
					<button class="preference-button" onclick={toggleTheme}>
						{preferences.theme.scheme === 'dark' ? 'Dark' : 'Light'}
					</button>
				</div>
				<div class="preference-item">
					<span class="preference-label">Animations</span>
					<button class="preference-button" onclick={toggleMotion}>
						{preferences.reduced_motion ? 'Disabled' : 'Enabled'}
					</button>
				</div>
			</div>

			<!-- System Color Settings -->
			<div class="preference-group">
				<h3>System Color</h3>
				<div class="color-grid">
					{#each Object.keys(colors) as colorID}
						{@const { contrastHsl, hsl } = colors[colorID][preferences.theme.scheme]}
						<button
							class="color-button"
							class:selected={preferences.theme.primaryColor === colorID}
							style:--color-hsl={hsl}
							style:--color-contrast-hsl={contrastHsl}
							onclick={() => setSystemColor(colorID)}
							aria-label="Select {colorID} color"
						>
							{#if preferences.theme.primaryColor === colorID}
								<svg
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="3"
								>
									<polyline points="20,6 9,17 4,12" />
								</svg>
							{/if}
						</button>
					{/each}
				</div>
			</div>
		</div>

		<div class="buttons">
			<button onclick={hide}>Done</button>
		</div>
	</section>
</SystemDialog>

<style>
	.system-preferences-section {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		padding: 1.5rem;
		width: 28rem;
		color: var(--system-color-dark);
	}

	.preferences-header {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		text-align: center;
	}

	.preferences-header h2 {
		font-size: 1.3rem;
		font-weight: 600;
		margin: 0;
		color: var(--system-color-dark);
	}

	.preferences-content {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.preference-group {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.preference-group h3 {
		font-size: 1rem;
		font-weight: 600;
		margin: 0;
		color: var(--system-color-dark);
		border-bottom: 1px solid rgba(0, 0, 0, 0.1);
		padding-bottom: 0.5rem;
	}

	.preference-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0.5rem 0;
	}

	.preference-label {
		font-size: 0.9rem;
		color: var(--system-color-dark);
		font-weight: 500;
	}

	.preference-button {
		background: var(--system-color-primary);
		color: var(--system-color-primary-contrast);
		border: none;
		padding: 0.4rem 1rem;
		border-radius: 0.4rem;
		font-size: 0.85rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
		min-width: 80px;
	}

	.preference-button:hover {
		background: hsla(var(--system-color-primary-hsl), 0.8);
	}

	.color-grid {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 0.5rem;
	}

	.color-button {
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		border: 2px solid rgba(0, 0, 0, 0.1);
		background: hsl(var(--color-hsl));
		color: hsl(var(--color-contrast-hsl));
		cursor: pointer;
		transition: all 0.2s ease;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.color-button:hover {
		transform: scale(1.1);
		border-color: rgba(0, 0, 0, 0.2);
	}

	.color-button.selected {
		border-color: rgba(0, 0, 0, 0.3);
		border-width: 3px;
		transform: scale(1.05);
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
		padding: 0.6rem 2rem;
		border-radius: 0.5rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.buttons button:hover {
		background: hsla(var(--system-color-primary-hsl), 0.8);
	}
</style>
