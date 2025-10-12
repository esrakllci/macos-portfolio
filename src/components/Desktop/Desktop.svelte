<script lang="ts">
	import Dock from '🍎/components/Dock/Dock.svelte';
	import TopBar from '🍎/components/TopBar/TopBar.svelte';
	import Wallpaper from '🍎/components/apps/WallpaperApp/Wallpaper.svelte';
	import BootupScreen from '🍎/components/Desktop/BootupScreen.svelte';
	import ContextMenu from '🍎/components/Desktop/ContextMenu.svelte';
	import DesktopIcons from '🍎/components/Desktop/DesktopIcons.svelte';
	import SystemUpdate from '🍎/components/Desktop/SystemUpdate.svelte';
	import WindowsArea from '🍎/components/Desktop/Window/WindowsArea.svelte';
	
	// Types and utilities
	import type { SelectionBox, Position } from '🍎/types/desktop';
	import { DESKTOP_CONSTANTS } from '🍎/configs/desktop/desktop-constants';
	import {
		createSelectionBox,
		getSelectedIconIds,
		shouldBlockDesktopSelection,
		clearDesktopSelections,
		updateDesktopSelections
	} from '🍎/helpers/desktop-utils';

	const isMac = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform);

	if (!isMac) {
		Promise.all([
			import('@fontsource/inter/latin-ext-300.css'),
			import('@fontsource/inter/latin-ext-400.css'),
			import('@fontsource/inter/latin-ext-500.css'),
			import('@fontsource/inter/latin-ext-600.css'),
		]);
	}

	let mainEl = $state<HTMLElement>();

	// Selection state - properly typed with $state
	let isSelecting = $state<boolean>(false);
	let selectionBox = $state<SelectionBox>({ x: 0, y: 0, width: 0, height: 0 });
	let startPosition = $state<Position>({ x: 0, y: 0 });

	function handleMouseDownDesktop(event: MouseEvent): void {
		// Use standardized helper to check if selection should be blocked
		if (shouldBlockDesktopSelection(event.target) || event.button !== DESKTOP_CONSTANTS.MOUSE.LEFT_BUTTON) {
			return;
		}

		// Clear any existing icon selections when starting selection box
		clearDesktopSelections();

		isSelecting = true;
		startPosition = { x: event.clientX, y: event.clientY };
		
		selectionBox = {
			x: startPosition.x,
			y: startPosition.y,
			width: 0,
			height: 0
		};

		event.preventDefault();
	}

	function handleMouseMoveDesktop(event: MouseEvent): void {
		if (!isSelecting) return;

		const currentPosition: Position = { x: event.clientX, y: event.clientY };

		// Use helper function to create selection box
		selectionBox = createSelectionBox(
			startPosition.x,
			startPosition.y,
			currentPosition.x,
			currentPosition.y
		);

		// Check which desktop icons are inside the selection box
		if (selectionBox.width > DESKTOP_CONSTANTS.SELECTION_MIN_SIZE && 
		    selectionBox.height > DESKTOP_CONSTANTS.SELECTION_MIN_SIZE) {
			updateIconSelections();
		}
	}

	function handleMouseUpDesktop(): void {
		if (!isSelecting) return;
		
		isSelecting = false;
		selectionBox = { x: 0, y: 0, width: 0, height: 0 };
	}

	/**
	 * Updates icon selections based on current selection box
	 * Uses standardized helper functions for consistency
	 */
	function updateIconSelections(): void {
		const selectedIds = getSelectedIconIds(selectionBox);
		updateDesktopSelections(selectedIds);
	}

	// Global mouse events with proper typing and naming
	$effect(() => {
		const handleGlobalMouseMove = (e: MouseEvent) => handleMouseMoveDesktop(e);
		const handleGlobalMouseUp = () => handleMouseUpDesktop();

		if (isSelecting) {
			document.addEventListener('mousemove', handleGlobalMouseMove);
			document.addEventListener('mouseup', handleGlobalMouseUp);
		}

		return () => {
			document.removeEventListener('mousemove', handleGlobalMouseMove);
			document.removeEventListener('mouseup', handleGlobalMouseUp);
		};
	});
</script>

<div bind:this={mainEl} class="container">
	<!-- Desktop area for selection -->
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div 
		class="desktop-area" 
		role="main"
		onmousedown={handleMouseDownDesktop}
	>
		<main>
			<TopBar />
			<WindowsArea />
			<Dock />
		</main>

		<Wallpaper />
		<DesktopIcons />
		<BootupScreen />
		<SystemUpdate />

		<!-- Selection box -->
		{#if isSelecting && (selectionBox.width > DESKTOP_CONSTANTS.SELECTION_MIN_SIZE / 2 || selectionBox.height > DESKTOP_CONSTANTS.SELECTION_MIN_SIZE / 2)}
			<div 
				class={DESKTOP_CONSTANTS.CSS_CLASSES.SELECTION_BOX}
				style="
					left: {selectionBox.x}px;
					top: {selectionBox.y}px;
					width: {selectionBox.width}px;
					height: {selectionBox.height}px;
				"
			></div>
		{/if}
	</div>

	<ContextMenu target_element={mainEl} />
</div>

<style>
	.container {
		height: 100%;
		width: 100%;
		max-width: 100vw;
		max-height: 100vh;
		overflow: hidden;
		position: relative;
	}

	.desktop-area {
		height: 100%;
		width: 100%;
		position: relative;
		user-select: none;
	}

	main {
		height: 100%;
		width: 100%;
		max-width: 100vw;
		max-height: 100vh;

		display: grid;
		grid-template-rows: auto 1fr auto;
		overflow: hidden;
	}



	.selection-box {
		position: fixed;
		background: hsla(var(--system-color-primary-hsl), var(--desktop-selection-opacity));
		border: 1px solid hsla(var(--system-color-primary-hsl), var(--desktop-selection-border-opacity));
		backdrop-filter: blur(2px);
		border-radius: 2px;
		z-index: var(--desktop-selection-z-index, 9999);
		pointer-events: none;
		animation: selection-appear var(--desktop-selection-duration, 100ms) ease-out;
		box-shadow: 
			0 0 0 0.5px hsla(var(--system-color-primary-hsl), var(--desktop-selection-shadow-opacity)),
			0 2px 8px hsla(var(--system-color-primary-hsl), 0.1);
	}

	@keyframes selection-appear {
		from {
			opacity: 0;
			transform: scale(0.95);
		}
		to {
			opacity: 1;
			transform: scale(1);
		}
	}
</style>
