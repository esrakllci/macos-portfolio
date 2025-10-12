import type { apps_config } from '🍎/configs/apps/apps-config';

export type AppID = keyof typeof apps_config;

export const apps = $state({
  open: {
    finder: false,
    calculator: false,
    calendar: false,
    terminal: false,
    wallpapers: false,
    linkedin: false, // Don't open window, direct link
    github: false, // Don't open window, direct link
    pdf_viewer: false,
    project_details: false,
    experience_details: false,
    notes: false,
  } as Record<AppID, boolean>,

  active: null as AppID | null,

  /**
   * Maximum zIndex for the active app
   * Initialize with 8, so that it becomes 10 when initialised (desktop icons z-index: 0)
   */
  active_z_index: 8,

  z_indices: {
    finder: 10,
    calculator: 10,
    calendar: 10,
    terminal: 10,
    wallpapers: 10,
    linkedin: 10, // Don't open window, direct link
    github: 10, // Don't open window, direct link
    pdf_viewer: 10,
    project_details: 10,
    experience_details: 10,
    notes: 10,
  } as Record<AppID, number>,

  is_being_dragged: false as boolean,

  // Window states for minimize/maximize functionality
  minimized: {
    finder: false,
    calculator: false,
    calendar: false,
    terminal: false,
    wallpapers: false,
    linkedin: false,
    github: false,
    pdf_viewer: false,
    project_details: false,
    experience_details: false,
    notes: false,
  } as Record<AppID, boolean>,
});


