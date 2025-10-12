export type AppConfig = {
	title: string;

	resizable?: boolean;
	height?: string | number;
	width?: string | number;

	should_open_window?: boolean;
	
	/** External link to open instead of app window */
	external_link?: string;

	/** The action to do when dock button is clicked */
	external_action?: (e: unknown) => void;

	/** Break before this app */
	dock_breaks_before?: boolean;
	
	/** Show in dock */
	show_in_dock?: boolean;
};

export const create_app_config = (et: AppConfig) =>
	({
		should_open_window: true,
		dock_breaks_before: false,
		show_in_dock: true,

		resizable: true,

		width: 600,
		height: 500,
		...et,
	}) satisfies AppConfig;
