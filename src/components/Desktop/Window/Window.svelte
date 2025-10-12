<script lang="ts">
	import {
		bounds,
		BoundsFrom,
		ControlFrom,
		controls,
		draggable,
		events,
		position,
	} from '@neodrag/svelte';
	import { onMount, untrack } from 'svelte';
	import { sineInOut } from 'svelte/easing';
	import { elevation } from '🍎/actions';
	import { apps_config } from '🍎/configs/apps/apps-config.ts';
	import { rand_int } from '🍎/helpers/random.ts';
	import { apps, type AppID } from '🍎/state/apps.svelte.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	import AppNexus from '🍎/components/apps/AppNexus.svelte';
	import TrafficLights from '🍎/components/Desktop/Window/TrafficLights.svelte';
	// Standardized window management imports
	import { DESKTOP_CONSTANTS } from '🍎/configs/desktop/desktop-constants';
	import {
		createInitialWindowState,
		getDockIconPosition,
		saveWindowState,
	} from '🍎/helpers/desktop-utils';
	import type { WindowState } from '🍎/types/desktop';

	const { app_id }: { app_id: AppID } = $props();

	let windowEl = $state<HTMLElement>();

	// Standardized window state management
	let windowState = $state<WindowState>(createInitialWindowState());

	const { height, width } = apps_config[app_id];

	const remModifier = +height * 1.2 >= window.innerHeight ? 24 : 16;

	const randX = rand_int(-600, 600);
	const randY = rand_int(-100, 100);

	let defaultPosition = {
		x: (document.body.clientWidth / 2 + randX) / 2,
		y: (100 + randY) / 2,
	};

	// Dragging her zaman enabled

	$effect(() => {
		apps.active_z_index;

		if (apps.active === app_id) {
			untrack(() => (apps.z_indices[app_id] = apps.active_z_index));
		}
	});

	function focusApp() {
		apps.active = app_id;
	}

	function windowCloseTransition(
		el: HTMLElement,
		{ duration = preferences.reduced_motion ? 0 : 300 }: SvelteTransitionConfig = {},
	): SvelteTransitionReturnType {
		const existingTransform = getComputedStyle(el).transform;

		return {
			duration,
			easing: sineInOut,
			css: (t) => `opacity: ${t}; transform: ${existingTransform} scale(${t})`,
		};
	}

	// maximizeApp function kaldırıldı

	function closeApp() {
		// Prevent multiple calls
		if (!apps.open[app_id]) return;

		// If maximized, restore DOM position before closing
		if (
			windowState.isMaximized &&
			windowEl &&
			windowEl.parentElement !== windowEl.closest('#windows-area')
		) {
			const windowsArea = document.querySelector('#windows-area');
			if (windowsArea) {
				windowsArea.appendChild(windowEl);
			}
		}

		// Reset all window states
		windowState = createInitialWindowState();
		apps.minimized[app_id] = false;

		// Hide window immediately
		if (windowEl) {
			windowEl.style.display = 'none';
		}

		// Close the app
		apps.open[app_id] = false;
	}

	function minimizeApp() {
		if (windowState.isMinimized) {
			// Restore from minimize
			apps.minimized[app_id] = false;
			windowState = {
				...windowState,
				isMinimized: false,
			};
		} else {
			// Save current state and minimize
			if (windowEl) {
				const savedState = saveWindowState(windowEl);
				windowState = {
					...windowState,
					originalPosition: savedState.originalPosition!,
					originalSize: savedState.originalSize!,
				};

				// Get dock icon position for animation
				const dockPosition = getDockIconPosition(app_id);

				// Animate to dock icon
				windowEl.style.transition = `all ${DESKTOP_CONSTANTS.MINIMIZE.ANIMATION_DURATION}ms ${DESKTOP_CONSTANTS.MINIMIZE.ANIMATION_EASING}`;
				windowEl.style.transform = `translate(${dockPosition.x - windowEl.getBoundingClientRect().left - windowEl.getBoundingClientRect().width / 2}px, ${dockPosition.y - windowEl.getBoundingClientRect().top - windowEl.getBoundingClientRect().height / 2}px) scale(${DESKTOP_CONSTANTS.MINIMIZE.SCALE_FACTOR})`;
				windowEl.style.opacity = '0';

				// After animation, hide completely
				setTimeout(() => {
					apps.minimized[app_id] = true;
					windowState = {
						...windowState,
						isMinimized: true,
					};
				}, DESKTOP_CONSTANTS.MINIMIZE.ANIMATION_DURATION);
			}
		}
	}

	function maximizeApp() {
		if (windowState.isMaximized) {
			// Restore: Move back to original container
			if (windowEl && windowEl.parentElement !== windowEl.closest('#windows-area')) {
				const windowsArea = document.querySelector('#windows-area');
				if (windowsArea) {
					windowsArea.appendChild(windowEl);
				}
			}
			// Update state with new object assignment (Svelte 5 requirement)
			windowState = {
				...windowState,
				isMaximized: false,
				isPositioned: false,
			};
		} else {
			// Save current window state using helper
			if (windowEl) {
				const savedState = saveWindowState(windowEl);

				// Update state with new object assignment
				windowState = {
					...windowState,
					originalPosition: savedState.originalPosition!,
					originalSize: savedState.originalSize!,
				};

				// Move window to body to escape overflow containers
				document.body.appendChild(windowEl);

				// INSTANTLY move to top-left with direct style manipulation
				windowEl.style.transition = 'none';
				windowEl.style.position = 'fixed';
				windowEl.style.top = '0px';
				windowEl.style.left = '0px';
				windowEl.style.right = 'auto';
				windowEl.style.bottom = 'auto';
				windowEl.style.zIndex = '10000';
				windowEl.style.transform = 'none';
				windowEl.style.translate = 'none';

				// Force reflow to apply position immediately
				windowEl.offsetHeight;
			}

			// Step 1: Position is now set, mark as positioned
			windowState = {
				...windowState,
				isPositioned: true,
			};

			// Step 2: After ensuring position, start size animation
			setTimeout(() => {
				if (windowEl) {
					// Re-enable transitions for size animation only
					windowEl.style.transition = `width ${DESKTOP_CONSTANTS.MINIMIZE.ANIMATION_DURATION}ms ${DESKTOP_CONSTANTS.MINIMIZE.ANIMATION_EASING}, height ${DESKTOP_CONSTANTS.MINIMIZE.ANIMATION_DURATION}ms ${DESKTOP_CONSTANTS.MINIMIZE.ANIMATION_EASING}`;
				}
				windowState = {
					...windowState,
					isMaximized: true,
				};
			}, 20);
		}
	}

	function onAppDragStart() {
		focusApp();
		apps.is_being_dragged = true;
	}

	function onAppDragEnd() {
		apps.is_being_dragged = false;
	}

	onMount(() => windowEl?.focus());
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	role="application"
	class="container"
	class:dark={preferences.theme.scheme === 'dark'}
	class:active={apps.active === app_id}
	class:positioned={windowState.isPositioned}
	class:maximized={windowState.isMaximized}
	style:width={windowState.isMaximized ? '100vw' : +width / remModifier + 'rem'}
	style:height={windowState.isMaximized ? '100vh' : +height / remModifier + 'rem'}
	style:z-index={apps.z_indices[app_id]}
	tabindex="-1"
	bind:this={windowEl}
	{@attach !windowState.isMaximized && !windowState.isPositioned
		? draggable(() => [
				controls({ allow: ControlFrom.selector('.app-window-drag-handle') }),
				bounds(BoundsFrom.viewport({ bottom: -6000, top: 27.2, left: -6000, right: -6000 })),
				position({ default: defaultPosition }),
				events({ onDragStart: onAppDragStart, onDragEnd: onAppDragEnd }),
			])
		: undefined}
	onclick={focusApp}
	onkeydown={() => {}}
	out:windowCloseTransition
>
	<div class="tl-container {app_id}" use:elevation={'window-traffic-lights'}>
		<TrafficLights
			{app_id}
			on_close_app={closeApp}
			on_maximize_app={maximizeApp}
			on_minimize_app={minimizeApp}
		/>
	</div>

	<AppNexus {app_id} is_being_dragged={apps.is_being_dragged} />
</section>

<style>
	.container {
		--elevated-shadow: 0px 8.5px 10px rgba(0, 0, 0, 0.115), 0px 68px 80px rgba(0, 0, 0, 0.23);

		width: 100%;
		height: 100%;

		display: grid;
		grid-template-rows: 1fr;

		position: absolute;
		top: 0;
		left: 0;

		will-change: width, height, transform, top, left, position;

		border-radius: 0.75rem;
		box-shadow: var(--elevated-shadow);

		cursor: var(--system-cursor-default), auto;

		/* Overflow kontrol */
		overflow: hidden;

		/* Box model kontrolü */
		box-sizing: border-box;

		&.positioned {
			position: fixed !important;
			top: 0 !important;
			left: 0 !important;
			right: auto !important;
			bottom: auto !important;
			z-index: 10000 !important;
			transition: none !important; /* No transition for positioning */
			transform: none !important; /* Override any transforms */
		}

		&.maximized {
			position: fixed;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			width: 100vw;
			height: 100vh;
			border-radius: 0;
			z-index: 10000; /* Menu bar'ın üstünde */

			/* Only animate size, not position */
			transition:
				width 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94),
				height 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			transform-origin: top left;
		}

		&.active {
			/* // --elevated-shadow: 0px 6.7px 12px rgba(0, 0, 0, 0.218), 0px 22.3px 40.2px rgba(0, 0, 0, 0.322),
      //   0px 100px 180px rgba(0, 0, 0, 0.54); */
			--elevated-shadow: 0px 8.5px 10px rgba(0, 0, 0, 0.28), 0px 68px 80px rgba(0, 0, 0, 0.56);
		}

		&.dark {
			& > :global(section),
			& > :global(div) {
				border-radius: inherit;
				box-shadow:
					inset 0 0 0 0.9px hsla(var(--system-color-dark-hsl), 0.3),
					0 0 0 1px hsla(var(--system-color-light-hsl), 0.5),
					var(--elevated-shadow);
			}
		}
	}

	.tl-container {
		position: absolute;
		top: 1rem;
		left: 1rem;
		z-index: 10001; /* Above maximized window */

		/* // Necessary, as `.container` tries to apply shadow on it */
		box-shadow: none !important;
	}
</style>
