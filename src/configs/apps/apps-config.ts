import { create_app_config } from '🍎/helpers/create-app-config.ts';

const wallpapers = create_app_config({
  title: 'Wallpapers',
  resizable: true,

  height: 600,
  width: 800,

  dock_breaks_before: true, // Wallpapers' set before other apps
});

const calculator = create_app_config({
  title: 'Calculator',
  resizable: false,

  height: 250 * 1.414,
  width: 250,
});

const calendar = create_app_config({
  title: 'Calendar',
  resizable: true,
});

const finder = create_app_config({
  title: 'Finder',
  resizable: true,
  height: 600,
  width: 800,
});

const pdf_viewer = create_app_config({
  title: 'PDF Viewer',
  resizable: true,
  height: '85vh', // Screen's %85 height
  width: 950, // Wider - A4 format
  show_in_dock: false, // Don't show in dock
});

const project_details = create_app_config({
  title: 'Project',
  resizable: true,
  height: '80vh',
  width: 800,
  show_in_dock: false, // Don't show in dock
});

const experience_details = create_app_config({
  title: 'Experience',
  resizable: true,
  height: '80vh',
  width: 800,
  show_in_dock: false, // Don't show in dock
});

const notes = create_app_config({
  title: 'Notes',
  resizable: true,
  height: '75vh',
  width: 700,
  show_in_dock: false, // Don't show in dock
});

const linkedin = create_app_config({
  title: 'LinkedIn',
  resizable: false,
  should_open_window: false, // Don't open window, direct link
  external_link: 'https://www.linkedin.com/in/esra-kellecii/',
  dock_breaks_before: true, // Set before other apps
});

const github = create_app_config({
  title: 'GitHub',
  resizable: false,
  should_open_window: false, // Don't open window, direct link
  external_link: 'https://github.com/esrakllci',
});

const terminal = create_app_config({
  title: 'Terminal',
  resizable: true,
  height: 500,
  width: 700,
});

export const apps_config = {
  // Essential Apps
  finder,
  calculator,
  calendar,
  terminal,
  wallpapers,

  // Social Links
  linkedin,
  github,

  // Hidden Apps (not in dock)
  pdf_viewer,
  project_details,
  experience_details,
  notes,
};
