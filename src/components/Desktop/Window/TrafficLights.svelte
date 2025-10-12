<script lang="ts">
	import CloseIcon from '🍎/components/SVG/traffic-lights/CloseSVG.svelte';
	import GreenLight from '🍎/components/SVG/traffic-lights/GreenLight.svelte';
	import MinimizeSvg from '🍎/components/SVG/traffic-lights/MinimizeSVG.svelte';
	import { apps_config } from '🍎/configs/apps/apps-config.ts';
	import { apps, type AppID } from '🍎/state/apps.svelte.ts';

	const {
		app_id,
		on_close_app,
		on_maximize_app,
		on_minimize_app,
	}: { 
		app_id: AppID; 
		on_close_app: () => void;
		on_maximize_app?: () => void;
		on_minimize_app?: () => void;
	} = $props();
</script>

<div class="container" class:unfocused={apps.active !== app_id}>
	<button class="close-light" onclick={(e) => { e.stopPropagation(); e.preventDefault(); on_close_app(); }}> <CloseIcon /> </button>
	<button 
		class="minimize-light" 
		onclick={(e) => { e.stopPropagation(); e.preventDefault(); on_minimize_app?.(); }}
		disabled={!on_minimize_app}
	> 
		<MinimizeSvg /> 
	</button>
	<button 
		class="stretch-light" 
		onclick={on_maximize_app}
		disabled={!on_maximize_app}
	>
		<GreenLight />
	</button>
</div>

<style>
	.container {
		--button-size: 0.8rem;

		/* // pointer-events: none; */

		display: grid;
		grid-template-columns: repeat(3, var(--button-size));
		align-items: center;
		gap: 0.6rem;

		height: 100%;

		&.unfocused button {
			--bgcolor: #b6b6b7;
			--border-color: hsla(var(--system-color-dark-hsl), 0.5);
		}

		:global(svg) {
			opacity: 0;
		}

		&:hover {
			button {
				transform: scale(1.2);
			}

			:global(svg) {
				opacity: 1;
			}
		}
	}

	button {
		height: var(--button-size);
		width: var(--button-size);

		/* // pointer-events: initial; */

		border-radius: 50%;

		background-color: var(--bgcolor);
		box-shadow: 0 0 0 0.5px var(--border-color);

		transition: transform 100ms ease-in;

		&:disabled {
			opacity: 0.5;
			cursor: not-allowed;
		}
	}

	.close-light {
		--bgcolor: #ff5f56;
		--border-color: #e0443e;
	}

	.stretch-light {
		--bgcolor: #27c93f;
		--border-color: #1aab29;

		:global(svg) {
			transform: rotate(90deg);
		}
	}

	.minimize-light {
		--bgcolor: #ffbd2e;
		--border-color: #dea123;
	}
</style>
