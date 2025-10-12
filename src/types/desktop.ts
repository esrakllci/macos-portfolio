/**
 * Desktop Selection & Interaction Types
 * Centralizes all desktop-related type definitions for consistency
 */

export interface Position {
	x: number;
	y: number;
}

export interface WindowState {
	isMaximized: boolean;
	isMinimized: boolean;
	isPositioned: boolean;
	originalPosition: Position;
	originalSize: { width: number; height: number };
}

export interface SelectionBox {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface GroupDragItem {
	id: string;
	startPos: Position;
}

export interface MouseState {
	isDown: boolean;
	initialPos: Position;
}

export interface DragState {
	isDragging: boolean;
	draggedItem: string | null;
	offset: Position;
	startPos: Position;
}

export interface GroupDragState {
	isGroupDragging: boolean;
	items: GroupDragItem[];
}

export interface SelectionState {
	selectedItem: string | null;
	selectedItems: Set<string>;
	isSelecting: boolean;
}

/**
 * Custom Event Types for Desktop ↔ DesktopIcons communication
 */
export interface ClearSelectionsEvent extends CustomEvent {
	type: 'clear-selections';
}

export interface UpdateSelectionsEvent extends CustomEvent<{
	selectedIds: string[];
}> {
	type: 'update-selections';
}

/**
 * Union type for all desktop custom events
 */
export type DesktopCustomEvent = 
	| ClearSelectionsEvent 
	| UpdateSelectionsEvent;

/**
 * Event handler types
 */
export type MouseEventHandler = (event: MouseEvent) => void;
export type DesktopMouseEventHandler = (event: MouseEvent) => void;
export type IconMouseEventHandler = (itemId: string, event: MouseEvent) => void;
export type CustomEventHandler<T extends CustomEvent = CustomEvent> = (event: T) => void;
