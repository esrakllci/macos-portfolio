/**
 * Desktop Constants
 * Centralized configuration for all desktop interaction behaviors
 */

export const DESKTOP_CONSTANTS = {
	// Drag & Drop
	DRAG_THRESHOLD: 3, // pixels to start drag
	DRAG_SCALE: 1.03, // scale during drag
	DRAG_OPACITY: 0.85, // opacity during drag
	GROUP_DRAG_SCALE: 1.02, // scale for group drag items
	GROUP_DRAG_OPACITY: 0.75, // opacity for group drag items

	// Selection
	SELECTION_OPACITY: 0.15, // selection box background opacity
	SELECTION_BORDER_OPACITY: 0.4, // selection box border opacity
	SELECTION_SHADOW_OPACITY: 0.2, // selection box shadow opacity
	SELECTION_MIN_SIZE: 10, // minimum selection box size to trigger

	// Icon Selection
	ICON_SELECTION_OPACITY: 0.8, // selected icon background opacity
	ICON_MULTI_SELECTION_OPACITY: 0.6, // multi-selected icon background opacity

	// Bounds & Positioning
	BOUNDS: {
		MIN_X: 20, // minimum X position for icons
		MIN_Y: 50, // minimum Y position for icons (below top bar)
		ICON_WIDTH: 90, // icon container width
		ICON_HEIGHT: 120, // icon container height (with text)
		DESKTOP_TOP_OFFSET: 28.8, // 1.8rem in pixels (TopBar height)
		DESKTOP_BOTTOM_OFFSET: 83.2, // 5.2rem in pixels (Dock height)
	},

	// Animations
	ANIMATION: {
		SELECTION_DURATION: 100, // ms
		DRAG_TRANSITION: '0.15s cubic-bezier(0.23, 1, 0.32, 1)',
		SELECTION_SCALE: 0.98, // scale on selection
		SELECTION_SCALE_DURATION: 150, // ms
	},

	// CSS Classes
	CSS_CLASSES: {
		DESKTOP_AREA: 'desktop-area',
		DESKTOP_ICONS: 'desktop-icons',
		DESKTOP_FOLDER: 'desktop-folder',
		SELECTION_BOX: 'selection-box',
		SELECTION_BG: 'selection-bg',
		DRAGGING: 'dragging',
		GROUP_DRAGGING: 'group-dragging',
		SELECTED: 'selected',
		MULTIPLE_SELECTED: 'multiple-selected',
		MULTIPLE: 'multiple',
	},

	// Z-Index Layers
	Z_INDEX: {
		DESKTOP_ICONS: 0,
		SELECTION_BOX: 9999,
		DRAGGING_ITEM: 1000,
		GROUP_DRAGGING_ITEMS: 999,
	},

	// Mouse Events
	MOUSE: {
		LEFT_BUTTON: 0, // event.button value for left click
		DOUBLE_CLICK_THRESHOLD: 300, // ms
	},

	// Spring Animation Settings
	SPRING: {
		STIFFNESS: 0.3,
		DAMPING: 0.8,
	},

	// Window Minimize
	MINIMIZE: {
		ANIMATION_DURATION: 300, // ms
		ANIMATION_EASING: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
		SCALE_FACTOR: 0.1, // final scale when minimized
		DOCK_OFFSET: 10, // distance from dock icon
		Z_INDEX: 10002, // above maximized windows
	},
} as const;

/**
 * CSS Custom Property Names
 * Standardized naming for CSS variables
 */
export const CSS_VARIABLES = {
	// System Colors
	PRIMARY_HSL: '--system-color-primary-hsl',
	PRIMARY: '--system-color-primary',
	
	// Desktop-specific variables (to be added to theme.css)
	DESKTOP_DRAG_SCALE: '--desktop-drag-scale',
	DESKTOP_DRAG_OPACITY: '--desktop-drag-opacity', 
	DESKTOP_SELECTION_OPACITY: '--desktop-selection-opacity',
	DESKTOP_SELECTION_BORDER_OPACITY: '--desktop-selection-border-opacity',
	DESKTOP_ICON_SELECTION_OPACITY: '--desktop-icon-selection-opacity',
} as const;

/**
 * Utility type to ensure all constants are readonly
 */
export type DesktopConstants = typeof DESKTOP_CONSTANTS;
export type CSSVariables = typeof CSS_VARIABLES;
