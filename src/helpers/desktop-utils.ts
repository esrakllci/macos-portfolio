/**
 * Desktop Utility Functions
 * Centralized helper functions for desktop interactions
 */

import type { SelectionBox, Position, GroupDragItem, WindowState } from '🍎/types/desktop';
import { DESKTOP_CONSTANTS } from '🍎/configs/desktop/desktop-constants';

/**
 * Creates a selection box from start and current mouse positions
 */
export function createSelectionBox(
	startX: number, 
	startY: number, 
	currentX: number, 
	currentY: number
): SelectionBox {
	return {
		x: Math.min(startX, currentX),
		y: Math.min(startY, currentY),
		width: Math.abs(currentX - startX),
		height: Math.abs(currentY - startY)
	};
}

/**
 * Checks if an element's center point is inside a selection box
 */
export function isElementInSelectionBox(elementRect: DOMRect, selectionBox: SelectionBox): boolean {
	const centerX = elementRect.left + elementRect.width / 2;
	const centerY = elementRect.top + elementRect.height / 2;
	
	return centerX >= selectionBox.x && 
	       centerX <= selectionBox.x + selectionBox.width &&
	       centerY >= selectionBox.y && 
	       centerY <= selectionBox.y + selectionBox.height;
}

/**
 * Calculates bounded position within desktop area
 */
export function getBoundedPosition(x: number, y: number, desktopEl?: HTMLElement | null): Position {
	const maxX = desktopEl ? 
		desktopEl.offsetWidth - DESKTOP_CONSTANTS.BOUNDS.ICON_WIDTH : 
		window.innerWidth - DESKTOP_CONSTANTS.BOUNDS.ICON_WIDTH;
	
	const maxY = desktopEl ? 
		desktopEl.offsetHeight - DESKTOP_CONSTANTS.BOUNDS.ICON_HEIGHT : 
		window.innerHeight - DESKTOP_CONSTANTS.BOUNDS.DESKTOP_BOTTOM_OFFSET - DESKTOP_CONSTANTS.BOUNDS.ICON_HEIGHT;

	return {
		x: Math.max(DESKTOP_CONSTANTS.BOUNDS.MIN_X, Math.min(maxX, x)),
		y: Math.max(DESKTOP_CONSTANTS.BOUNDS.MIN_Y, Math.min(maxY, y))
	};
}

/**
 * Checks if a drag should start based on mouse movement
 */
export function shouldStartDrag(startPos: Position, currentPos: Position): boolean {
	const dx = currentPos.x - startPos.x;
	const dy = currentPos.y - startPos.y;
	
	return Math.abs(dx) > DESKTOP_CONSTANTS.DRAG_THRESHOLD || 
	       Math.abs(dy) > DESKTOP_CONSTANTS.DRAG_THRESHOLD;
}

/**
 * Gets all desktop icon elements that are currently in the selection box
 */
export function getSelectedIconIds(selectionBox: SelectionBox): string[] {
	const iconElements = document.querySelectorAll(`.${DESKTOP_CONSTANTS.CSS_CLASSES.DESKTOP_FOLDER}`);
	const selectedIds: string[] = [];

	iconElements.forEach((iconEl) => {
		const rect = iconEl.getBoundingClientRect();
		
		if (isElementInSelectionBox(rect, selectionBox)) {
			const iconId = iconEl.getAttribute('data-icon-id');
			if (iconId) selectedIds.push(iconId);
		}
	});

	return selectedIds;
}

/**
 * Dispatches a custom event to the desktop icons container
 */
export function dispatchDesktopEvent<T = any>(eventType: string, detail?: T): void {
	const desktopIconsElement = document.querySelector(`.${DESKTOP_CONSTANTS.CSS_CLASSES.DESKTOP_ICONS}`);
	
	if (desktopIconsElement) {
		const event = detail ? 
			new CustomEvent(eventType, { detail }) : 
			new CustomEvent(eventType);
		
		desktopIconsElement.dispatchEvent(event);
	}
}

/**
 * Clears all desktop icon selections
 */
export function clearDesktopSelections(): void {
	dispatchDesktopEvent('clear-selections');
}

/**
 * Updates desktop icon selections with the given IDs
 */
export function updateDesktopSelections(selectedIds: string[]): void {
	dispatchDesktopEvent('update-selections', { selectedIds });
}

/**
 * Checks if the target element should block desktop selection
 */
export function shouldBlockDesktopSelection(target: EventTarget | null): boolean {
	if (!target || !(target instanceof Element)) return false;
	
	const selectors = [
		'.dock',
		'.top-bar', 
		'[role="application"]', // App windows
		'.window',             // Generic window class
		'.finder-content',     // Finder specific content
		'.finder-grid',        // Finder file grid
		'.finder-item',        // Finder files
		`.${DESKTOP_CONSTANTS.CSS_CLASSES.DESKTOP_FOLDER}`, // Desktop icons
		'.context-menu',
		'button',
		'input',
	];
	
	return selectors.some(selector => target.closest(selector)) ||
	       target.tagName === 'BUTTON' ||
	       target.tagName === 'INPUT' ||
	       target.tagName === 'A';
}

/**
 * Creates group drag items from selected item IDs and their current positions
 */
export function createGroupDragItems(selectedIds: string[], desktopItems: any[]): GroupDragItem[] {
	return Array.from(selectedIds).map(id => {
		const item = desktopItems.find(f => f.id === id);
		return {
			id,
			startPos: { x: item?.x || 0, y: item?.y || 0 }
		};
	});
}

/**
 * Updates positions for all items in a group drag operation
 */
export function updateGroupDragPositions(
	groupDragItems: GroupDragItem[],
	desktopItems: any[],
	deltaX: number,
	deltaY: number,
	desktopEl?: HTMLElement | null
): void {
	groupDragItems.forEach(({ id, startPos }) => {
		const itemIndex = desktopItems.findIndex(f => f.id === id);
		if (itemIndex !== -1) {
			const newPos = getBoundedPosition(
				startPos.x + deltaX,
				startPos.y + deltaY,
				desktopEl
			);
			
			desktopItems[itemIndex].x = newPos.x;
			desktopItems[itemIndex].y = newPos.y;
		}
	});
}

/**
 * Window Management Utilities for Minimize Feature
 */

/**
 * Calculates dock icon position for minimize animation
 */
export function getDockIconPosition(appId: string): Position {
	const dockElement = document.querySelector(`[data-app-id="${appId}"]`);
	if (dockElement) {
		const rect = dockElement.getBoundingClientRect();
		return {
			x: rect.left + rect.width / 2,
			y: rect.top + rect.height / 2
		};
	}
	
	// Fallback: center of dock area
	const dock = document.querySelector('.dock');
	if (dock) {
		const rect = dock.getBoundingClientRect();
		return {
			x: rect.left + rect.width / 2,
			y: rect.top + rect.height / 2
		};
	}
	
	// Final fallback: bottom center of screen
	return {
		x: window.innerWidth / 2,
		y: window.innerHeight - 50
	};
}

/**
 * Creates initial window state
 */
export function createInitialWindowState(): WindowState {
	return {
		isMaximized: false,
		isMinimized: false,
		isPositioned: false,
		originalPosition: { x: 0, y: 0 },
		originalSize: { width: 0, height: 0 }
	};
}

/**
 * Saves window state before minimize/maximize
 */
export function saveWindowState(windowEl: HTMLElement): Partial<WindowState> {
	if (!windowEl) return {};
	
	const rect = windowEl.getBoundingClientRect();
	return {
		originalPosition: { x: rect.left, y: rect.top },
		originalSize: { width: rect.width, height: rect.height }
	};
}
