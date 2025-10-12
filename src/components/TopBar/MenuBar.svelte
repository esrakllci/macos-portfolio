<script lang="ts">
	import AppleIcon from '~icons/mdi/apple';
	import { click_outside, elevation, focus_outside } from '🍎/actions';
	import Menu from '🍎/components/TopBar/Menu.svelte';
	import { menubar_state } from '🍎/state/menubar.svelte';
	import { preferences } from '🍎/state/preferences.svelte.ts';
</script>

<div
	class="container"
	class:dark={preferences.theme.scheme === 'dark'}
	use:click_outside={() => (menubar_state.active = '')}
	use:focus_outside={() => (menubar_state.active = '')}
>
	{#each Object.entries(menubar_state.menus) as [menuID, menuConfig]}
		<div>
			<div style:height="100%">
				<button
					class="menu-button"
					class:default-menu={menuID === 'default'}
					class:apple-icon-button={menuID === 'apple'}
					style:--scale={menubar_state.active === menuID ? 1 : 0}
					onclick={() => (menubar_state.active = menuID)}
					onmouseover={() => menubar_state.active && (menubar_state.active = menuID)}
					onfocus={() => (menubar_state.active = menuID)}
				>
					{#if menuID === 'apple'}
						<AppleIcon />
					{:else}
						{menuConfig.title}
					{/if}
				</button>
			</div>

			<div
				class="menu-parent"
				style:visibility={menubar_state.active === menuID ? 'visible' : 'hidden'}
				use:elevation={'menubar-menu-parent'}
			>
				<Menu menu={menuConfig.menu} />
			</div>
		</div>
	{/each}
</div>

<style>
	.container {
		height: 100%;

		display: flex;
		position: relative;
	}

	.menu-parent {
		position: absolute;
		margin-top: 1.5px;
	}

	.menu-button {
		font-weight: 500;

		border-radius: 0.25rem;

		position: relative;
		z-index: 1;

		padding: 0 0.5rem;

		height: 100%;

		&.default-menu {
			font-weight: 600 !important;
			margin: 0 6px;
		}

		&::after {
			content: '';

			position: absolute;
			top: 50%;
			left: 50%;
			z-index: -1;

			/* macOS style - daha küçük hover area */
			height: 1.2rem;
			width: 100%;

			border-radius: 0.3rem;

			transform: translate(-50%, -50%) scale(var(--scale), var(--scale));
			transform-origin: center center;

			transition: transform 100ms ease;

			/* Light mode hover */
			background-color: rgba(0, 0, 0, 0.08);
		}
	}

	.apple-icon-button {
		margin: 0 0rem 0 0.5rem;
		padding: 0 0.7rem;

		display: block;

		:global(svg) {
			font-size: 1rem;
		}
	}

	/* Dark mode support */
	.container.dark .menu-button::after {
		/* Dark mode hover */
		background-color: rgba(255, 255, 255, 0.15);
	}
</style>
