<script lang="ts">
	import { fade_out } from '🍎/helpers/fade';
	import { should_show_notch } from '🍎/state/menubar.svelte.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	import { sineIn } from 'svelte/easing';
	import { fade } from 'svelte/transition';
	import ActionCenterToggle from '🍎/components/TopBar/ActionCenterToggle.svelte';
	import MenuBar from '🍎/components/TopBar/MenuBar.svelte';
	import TopBarTime from '🍎/components/TopBar/TopBarTime.svelte';
</script>

<header class:dark={preferences.theme.scheme === 'dark'}>
	<MenuBar />

	<span style:flex="1 1 auto"></span>

	{#if should_show_notch.value}
		<div class="notch" in:fade={{ duration: 150, easing: sineIn }} out:fade_out>
			<span> <img src="/emojis/wink.png" alt="Wink emoji" class="emoji" /> </span>
		</div>
	{/if}

	<ActionCenterToggle />

	<button>
		<TopBarTime />
	</button>
</header>

<style>
	header {
		display: flex;
		align-items: center;

		position: relative;

		width: 100%;
		height: 1.8rem;

		/* Light mode - açık arka plan, koyu text */
		background-color: rgba(248, 248, 248, 0.9);
		color: #1d1d1f;
		fill: #1d1d1f;

		button {
			font-weight: 500;
			font-size: 0.8rem;
			font-family: var(--system-font-family);

			letter-spacing: 0.3px;

			position: relative;

			height: 100%;

			/* Light mode text shadow */
			text-shadow: 0 0 1px hsla(0, 0%, 0%, 0.1);
		}

		/* Dark mode - koyu arka plan, beyaz text */
		&.dark {
			background-color: rgba(25, 25, 25, 0.9);
			color: #f5f5f7;
			fill: #f5f5f7;

			button {
				/* Dark mode text shadow */
				text-shadow: 0 0 1px hsla(0, 0%, 100%, 0.1);
			}
		}
	}

	.notch {
		--width: 140px;

		display: grid;
		place-items: center;

		position: absolute;
		top: 0;
		left: 50%;

		width: var(--width);
		height: 95%;

		background-color: #222;
		border-radius: 0 0 0.5rem 0.5rem;
		transform: translateX(-50%);

		& > span {
			opacity: 0;
			color: #999;
			font-size: 0.75rem;
			font-weight: 500;

			transition: opacity 0.2s ease-in-out;
		}

		&:hover {
			& > span {
				opacity: 1;
			}
		}

		/* // for outward curves */
		&::before,
		&::after {
			content: '';
			position: absolute;
			top: 0;
			height: 16px;
			width: 16px;
			border-radius: 50%;
		}
		&::before {
			left: -16px;
			box-shadow: 8px -8px #222;
		}
		&::after {
			right: -16px;
			box-shadow: -8px -8px #222;
		}
	}

	header::before {
		content: '';

		width: inherit;
		height: inherit;

		position: fixed;
		left: 0;
		top: 0;

		z-index: 0;
		backdrop-filter: blur(12px);
	}

	.emoji {
		height: 1.5em;
		width: 1.5em;

		vertical-align: middle;
	}
</style>
