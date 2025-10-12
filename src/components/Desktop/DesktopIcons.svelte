<script lang="ts">
	import { onMount } from 'svelte';
	import { spring } from 'svelte/motion';
	import { apps } from '🍎/state/apps.svelte.ts';
	import { desktopItems as baseDesktopItems, type DesktopItem } from '🍎/configs/desktop/desktop-items.ts';
	
	// Types and utilities
	import type { 
		Position, 
		MouseState, 
		DragState, 
		GroupDragState, 
		SelectionState,
		UpdateSelectionsEvent 
	} from '🍎/types/desktop';
	import { DESKTOP_CONSTANTS } from '🍎/configs/desktop/desktop-constants';
	import {
		shouldStartDrag,
		getBoundedPosition,
		createGroupDragItems,
		updateGroupDragPositions
	} from '🍎/helpers/desktop-utils';

	let desktopItems = $state<DesktopItem[]>(baseDesktopItems.map(item => ({ ...item })));

	// State management with proper typing
	let selectionState = $state<SelectionState>({
		selectedItem: null,
		selectedItems: new Set(),
		isSelecting: false
	});
	
	let mouseState = $state<MouseState>({
		isDown: false,
		initialPos: { x: 0, y: 0 }
	});
	
	let dragState = $state<DragState>({
		isDragging: false,
		draggedItem: null,
		offset: { x: 0, y: 0 },
		startPos: { x: 0, y: 0 }
	});
	
	let groupDragState = $state<GroupDragState>({
		isGroupDragging: false,
		items: []
	});
	
	// Spring animation for selection opacity only
	const selectionOpacity = spring(0, { 
		stiffness: DESKTOP_CONSTANTS.SPRING.STIFFNESS, 
		damping: DESKTOP_CONSTANTS.SPRING.DAMPING 
	});

	function handleMouseDownIcon(itemId: string, event: MouseEvent): void {
		event.preventDefault();
		event.stopPropagation(); // Prevent Desktop selection box from starting
		
		// Update mouse state
		mouseState.isDown = true;
		dragState.draggedItem = itemId;
		
		// Get item and set initial positions
		const item = desktopItems.find(f => f.id === itemId);
		if (item) {
			mouseState.initialPos = { x: event.clientX, y: event.clientY };
			dragState.startPos = { x: item.x || 0, y: item.y || 0 };
		}
		
		// Selection logic - similar to macOS behavior
		if (selectionState.selectedItems.has(itemId) && selectionState.selectedItems.size > 1) {
			// Clicking on an already selected item in a group - keep group selection
			selectionState.selectedItem = itemId; // Make this the primary selected item
		} else {
			// Clicking on unselected item or single selection - select only this item
			selectionState.selectedItems = new Set([itemId]);
			selectionState.selectedItem = itemId;
		}
		selectionOpacity.set(1);
	}

	function handleMouseMoveIcon(event: MouseEvent): void {
		if (!mouseState.isDown || !dragState.draggedItem) return;
		
		const currentPos: Position = { x: event.clientX, y: event.clientY };
		const dx = currentPos.x - mouseState.initialPos.x;
		const dy = currentPos.y - mouseState.initialPos.y;
		
		// Check if drag should start using helper function
		if (!dragState.isDragging && shouldStartDrag(mouseState.initialPos, currentPos)) {
			dragState.isDragging = true;
			
			// Check if this is a group drag (multiple items selected and dragged item is one of them)
			if (selectionState.selectedItems.has(dragState.draggedItem) && selectionState.selectedItems.size > 1) {
				groupDragState.isGroupDragging = true;
				
				// Create group drag items using helper function
				groupDragState.items = createGroupDragItems(
					Array.from(selectionState.selectedItems), 
					desktopItems
				);
			} else {
				groupDragState.isGroupDragging = false;
			}
		}
		
		if (dragState.isDragging && dragState.draggedItem) {
			event.preventDefault();
			
			// Get desktop element for bounds calculation
			const desktopEl = document.querySelector(`.${DESKTOP_CONSTANTS.CSS_CLASSES.DESKTOP_ICONS}`) as HTMLElement;
			
			if (groupDragState.isGroupDragging) {
				// Move all selected items together using helper function
				updateGroupDragPositions(
					groupDragState.items,
					desktopItems,
					dx,
					dy,
					desktopEl
				);
			} else {
				// Move single item
				const itemIndex = desktopItems.findIndex(f => f.id === dragState.draggedItem);
				if (itemIndex !== -1) {
					const newPos = getBoundedPosition(
						dragState.startPos.x + dx,
						dragState.startPos.y + dy,
						desktopEl
					);
					
					desktopItems[itemIndex].x = newPos.x;
					desktopItems[itemIndex].y = newPos.y;
				}
			}
		}
	}

	function handleMouseUpIcon(event: MouseEvent): void {
		if (!mouseState.isDown) return;
		
		const wasDragging = dragState.isDragging;
		
		// Reset all states
		mouseState.isDown = false;
		dragState.isDragging = false;
		groupDragState.isGroupDragging = false;
		groupDragState.items = [];
		
		// If no drag occurred, this was just a click - handle selection
		if (!wasDragging && dragState.draggedItem) {
			selectionState.selectedItem = dragState.draggedItem;
			selectionOpacity.set(1);
		}
		
		// Clear drag state
		dragState.draggedItem = null;
	}

	function handleDoubleClickIcon(itemId: string, event: MouseEvent): void {
		// Prevent drag during double click
		event.preventDefault();
		event.stopPropagation();
		
		// Ignore double click if currently dragging
		if (dragState.isDragging) return;
		
		const item = desktopItems.find(i => i.id === itemId);
		if (!item) return;
		
		if (item.type === 'folder') {
			// Update Finder state
			import('🍎/state/finder.svelte.ts').then(({ finderState }) => {
				finderState.requestedFolder = itemId;
				finderState.requestId = Date.now(); // Unique request ID
				
				// Open Finder
				apps.open.finder = true;
				apps.active = 'finder';
			});
		} else if (item.type === 'file' && item.fileType === 'pdf' && item.path) {
			// Open PDF Viewer app
			apps.open.pdf_viewer = true;
			apps.active = 'pdf_viewer';
		}
	}

	function handleOutsideClick(event: MouseEvent): void {
		// Clear selection if clicked area is not a desktop folder
		const target = event.target as HTMLElement;
		if (!target.closest(`.${DESKTOP_CONSTANTS.CSS_CLASSES.DESKTOP_FOLDER}`)) {
			selectionOpacity.set(0);
			selectionState.selectedItem = null;
		}
	}

	// Handle custom events from Desktop component
	function handleClearSelections(): void {
		selectionState.selectedItem = null;
		selectionState.selectedItems = new Set();
		selectionOpacity.set(0);
	}

	function handleUpdateSelections(event: UpdateSelectionsEvent): void {
		const { selectedIds } = event.detail;
		selectionState.selectedItems = new Set(selectedIds);
		
		// If only one item selected, also set selectedItem for backward compatibility
		if (selectedIds.length === 1) {
			selectionState.selectedItem = selectedIds[0];
			selectionOpacity.set(1);
		} else if (selectedIds.length > 1) {
			selectionState.selectedItem = null; // Clear single selection when multiple selected
		} else {
			selectionState.selectedItem = null;
			selectionOpacity.set(0);
		}
	}

	onMount(() => {
		const desktopIconsEl = document.querySelector(`.${DESKTOP_CONSTANTS.CSS_CLASSES.DESKTOP_ICONS}`);
		
		document.addEventListener('mouseup', handleMouseUpIcon);
		document.addEventListener('mousemove', handleMouseMoveIcon);
		document.addEventListener('click', handleOutsideClick);
		
		// Listen for custom events from Desktop component
		if (desktopIconsEl) {
			desktopIconsEl.addEventListener('clear-selections', handleClearSelections);
			desktopIconsEl.addEventListener('update-selections', handleUpdateSelections as EventListener);
		}
		
		return () => {
			document.removeEventListener('mouseup', handleMouseUpIcon);
			document.removeEventListener('mousemove', handleMouseMoveIcon);
			document.removeEventListener('click', handleOutsideClick);
			
			if (desktopIconsEl) {
				desktopIconsEl.removeEventListener('clear-selections', handleClearSelections);
				desktopIconsEl.removeEventListener('update-selections', handleUpdateSelections as EventListener);
			}
		};
	});
</script>

<div class="desktop-icons">
	{#each desktopItems as item}
		<div
			class={DESKTOP_CONSTANTS.CSS_CLASSES.DESKTOP_FOLDER}
			class:selected={selectionState.selectedItem === item.id || selectionState.selectedItems.has(item.id)}
			class:multiple-selected={selectionState.selectedItems.has(item.id) && selectionState.selectedItems.size > 1}
			class:dragging={dragState.isDragging && dragState.draggedItem === item.id}
			class:group-dragging={groupDragState.isGroupDragging && selectionState.selectedItems.has(item.id)}
			style="left: {item.x}px; top: {item.y}px;"
			data-icon-id={item.id}
			onmousedown={(e) => handleMouseDownIcon(item.id, e)}
			ondblclick={(e) => handleDoubleClickIcon(item.id, e)}
			role="button"
			tabindex="0"
		>
					<!-- Selection background -->
		{#if selectionState.selectedItem === item.id || selectionState.selectedItems.has(item.id)}
			<div 
				class={DESKTOP_CONSTANTS.CSS_CLASSES.SELECTION_BG}
				class:multiple={selectionState.selectedItems.has(item.id) && selectionState.selectedItems.size > 1}
				style="opacity: {selectionState.selectedItems.has(item.id) ? 1 : $selectionOpacity};"
			></div>
		{/if}
		
		<div class="folder-content">
			{#if item.type === 'folder'}
				<img src="/desktop/macbook-folder.png" alt="Folder" class="folder-icon" />
			{:else if item.fileType === 'pdf'}
				<div class="pdf-icon">
					<div class="pdf-icon-bg">
						<span class="pdf-text">PDF</span>
					</div>
				</div>
			{/if}
			<div class="folder-name">{item.name}</div>
		</div>
		</div>
	{/each}
</div>

<style>
	.desktop-icons {
		position: absolute;
		top: 1.8rem; /* TopBar altı */
		left: 0;
		right: 0;
		bottom: 5.2rem; /* Dock üstü */
		pointer-events: none;
		z-index: 0; /* Window'ların altında ama tıklanabilir */
	}

	.desktop-folder {
		position: absolute;
		pointer-events: auto;
		cursor: grab; /* Default grab cursor */
		user-select: none;
		outline: none;
		transform-origin: center;
		transition: all 0.15s cubic-bezier(0.23, 1, 0.32, 1); /* Daha smooth */
		
		&:focus {
			outline: none;
		}
		
		&:active {
			cursor: grabbing; /* Mouse down sırasında grabbing */
		}
		
		&.dragging {
			z-index: var(--desktop-drag-z-index, 1000);
			transition: none; /* Disable transitions during drag */
			cursor: grabbing !important;
			opacity: var(--desktop-drag-opacity);
			transform: scale(var(--desktop-drag-scale)) !important;
			filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.3));
		}
		
		&.group-dragging {
			z-index: var(--desktop-group-drag-z-index, 999);
			transition: none;
			cursor: grabbing !important;
			opacity: var(--desktop-group-drag-opacity);
			transform: scale(var(--desktop-group-drag-scale)) !important;
			filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.25));
		}
		
		&:focus-visible {
			.folder-content {
				background: rgba(255, 255, 255, 0.2);
				backdrop-filter: blur(10px);
				border: 1px solid rgba(255, 255, 255, 0.3);
				border-radius: 0.5rem;
				box-shadow: 
					inset 0 1px 0 rgba(255, 255, 255, 0.2),
					0 1px 2px rgba(0, 0, 0, 0.1);
			}
		}

		&.selected {
			.folder-name {
				background: var(--system-color-primary);
				color: white;
				font-weight: 600;
				border-radius: 4px;
				padding: 0px 6px;
				
				/* Yazı şekline göre dinamik padding */
				display: inline-block;
				width: fit-content;
				max-width: 110px;
				white-space: normal;
				word-wrap: break-word;
				
				/* Her satır ayrı background alır */
				box-decoration-break: clone;
				-webkit-box-decoration-break: clone;
			}
		}

		&.multiple-selected {
			.folder-name {
				background: var(--system-color-primary);
				color: white;
				font-weight: 600;
				border-radius: 4px;
				padding: 0px 6px;
				
				/* Yazı şekline göre dinamik padding */
				display: inline-block;
				width: fit-content;
				max-width: 110px;
				white-space: normal;
				word-wrap: break-word;
				
				/* Her satır ayrı background alır */
				box-decoration-break: clone;
				-webkit-box-decoration-break: clone;
			}
		}
	}
	
	.selection-bg {
		position: absolute;
		top: 8px; /* padding above folder icon */
		left: 9px; /* equal padding left of folder icon */
		width: 72px; /* folder icon + 8px padding */
		height: 72px; /* folder icon + 8px padding */
		background: hsla(var(--system-color-primary-hsl), var(--desktop-icon-selection-opacity));
		border-radius: 0.4rem;
		pointer-events: none;
		box-shadow: 
			0 0 0 1px hsla(var(--system-color-primary-hsl), 0.2),
			0 1px 3px hsla(var(--system-color-primary-hsl), 0.2);

		&.multiple {
			background: hsla(var(--system-color-primary-hsl), var(--desktop-icon-multi-selection-opacity));
			animation: pulse-selection 0.3s ease-in-out;
		}
	}

	@keyframes pulse-selection {
		0% { opacity: 0.3; }
		50% { opacity: 0.8; }
		100% { opacity: 1; }
	}
	
	.folder-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		padding: 0.75rem 0.75rem 0.5rem 0.75rem; /* Alt padding'i az tut */
		border-radius: 0.5rem;
		transition: all 0.15s ease;
		position: relative;
		
		/* Sabit boyut - genişlik değişmesin */
		width: 90px;
		min-width: 90px;
		max-width: 90px;
		min-height: 100px; /* 2 satır için yeterli yükseklik */
	}
	
	.folder-icon {
		width: 64px;
		height: 64px;
		object-fit: contain;
		filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.25));
	}

	.pdf-icon {
		width: 64px;
		height: 64px;
		margin-bottom: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.pdf-icon-bg {
		width: 48px;
		height: 62px;
		background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
		border-radius: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
		position: relative;
		
		&::before {
			content: '';
			position: absolute;
			top: 0;
			right: 0;
			width: 12px;
			height: 12px;
			background: linear-gradient(225deg, #ffffff 50%, transparent 50%);
			border-radius: 0 6px 0 0;
		}
	}

	.pdf-text {
		color: white;
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 0.5px;
		margin-top: 4px;
	}

	.folder-name {
		color: white;
		font-size: 0.75rem;
		font-weight: 500;
		text-align: center;
		text-shadow: 
			0 1px 3px rgba(0, 0, 0, 0.8),
			0 0 8px rgba(0, 0, 0, 0.3);
		
		/* macOS-style text wrapping */
		width: 100%;
		max-width: 110px;
		
		/* Allow wrapping for up to 2 lines, then ellipsis */
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		text-overflow: ellipsis;
		word-wrap: break-word;
		hyphens: auto;
		
		line-height: 1.2;
		max-height: calc(2 * 1.2em); /* 2 lines max */
		font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif;
		letter-spacing: -0.01em;
		
		/* Better text rendering */
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}


</style>
