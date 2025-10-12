<script lang="ts">
	import type { AppID } from '🍎/state/apps.svelte';

	const {
		app_id,
		is_being_dragged,
	}: {
		app_id: AppID;
		is_being_dragged: boolean;
	} = $props();
</script>

{#if app_id === 'calendar'}
	{#await import('🍎/components/apps/Calendar/Calendar.svelte') then { default: Calendar }}
		<Calendar />
	{/await}
{:else if app_id === 'calculator'}
	{#await import('🍎/components/apps/Calculator/Calculator.svelte') then { default: Calculator }}
		<Calculator />
	{/await}
{:else if app_id === 'wallpapers'}
	{#await import('🍎/components/apps/WallpaperApp/WallpaperSelectorApp.svelte') then { default: WallpaperSelector }}
		<WallpaperSelector />
	{/await}
{:else if app_id === 'pdf_viewer'}
	{#await import('🍎/components/apps/PDFViewer/PDFViewer.svelte') then { default: PDFViewer }}
		<PDFViewer pdfPath="/desktop/Esra-KELLECI.pdf" />
	{/await}
{:else if app_id === 'finder'}
	{#await import('🍎/components/apps/Finder/Finder.svelte') then { default: Finder }}
		<Finder />
	{/await}
{:else if app_id === 'terminal'}
	{#await import('🍎/components/apps/Terminal/Terminal.svelte') then { default: Terminal }}
		<Terminal />
	{/await}
{:else if app_id === 'project_details'}
	{#await import('🍎/components/apps/ProjectDetails/ProjectDetails.svelte') then { default: ProjectDetails }}
		<ProjectDetails />
	{/await}
{:else if app_id === 'experience_details'}
	{#await import('🍎/components/apps/ExperienceDetails/ExperienceDetails.svelte') then { default: ExperienceDetails }}
		<ExperienceDetails />
	{/await}
{:else if app_id === 'notes'}
	{#await import('🍎/components/apps/Notes/Notes.svelte') then { default: Notes }}
		<Notes />
	{/await}
{:else}
	{#await import('🍎/components/apps/AppStore/AppStore.svelte') then { default: AppStore }}
		<AppStore {app_id} />
	{/await}
{/if}
