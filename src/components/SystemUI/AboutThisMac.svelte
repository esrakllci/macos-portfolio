<script lang="ts">
	import SystemDialog from '🍎/components/SystemUI/SystemDialog.svelte';

	let about_dialog = $state<SystemDialog>();

	export function show() {
		about_dialog?.open();
	}

	export function hide() {
		about_dialog?.close();
	}
</script>

<SystemDialog bind:this={about_dialog}>
	<section class="about-mac-section">
		<div class="mac-icon">
			<img
				width="128"
				height="128"
				src="/app-icons/finder/256.webp"
				alt="macOS"
				draggable="false"
			/>
		</div>

		<div class="system-info">
			<h2>macOS Web Simulation</h2>
			<p class="version">Version 1.0.0</p>
			<p class="model">MacBook Kernel (Web)</p>
			<p class="chip">Apple M1 Simulator</p>
			<p class="memory">16 GB Memory</p>
		</div>

		<div class="details">
			<p><strong>Built with:</strong> Svelte 5 + TypeScript</p>
			<p><strong>Created by:</strong> Esra Kelleci</p>
			<p><strong>GitHub:</strong> @esrakllci</p>
		</div>

		<div class="buttons">
			<button onclick={hide}>OK</button>
		</div>
	</section>
</SystemDialog>

<style>
	.about-mac-section {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.5rem;
		padding: 2rem;
		width: 24rem;
		color: var(--system-color-dark);
		text-align: center;
	}

	.mac-icon {
		margin-bottom: 1rem;
	}

	.system-info h2 {
		font-size: 1.5rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
		color: var(--system-color-dark);
	}

	.system-info p {
		margin: 0.25rem 0;
		font-size: 0.9rem;
		color: var(--system-color-dark);
		opacity: 0.8;
	}

	.version {
		font-weight: 500;
	}

	.details {
		background: rgba(0, 0, 0, 0.05);
		border-radius: 8px;
		padding: 1rem;
		width: 100%;
		text-align: left;
	}

	.details p {
		margin: 0.5rem 0;
		font-size: 0.85rem;
		color: var(--system-color-dark);
	}

	.details strong {
		font-weight: 600;
	}

	.buttons {
		width: 100%;
		display: flex;
		justify-content: center;
		margin-top: 0.5rem;
	}

	.buttons button {
		background: var(--system-color-primary);
		color: var(--system-color-primary-contrast);
		border: none;
		padding: 0.5rem 2rem;
		border-radius: 0.5rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.buttons button:hover {
		background: hsla(var(--system-color-primary-hsl), 0.8);
	}
</style>
