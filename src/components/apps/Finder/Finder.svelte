<script lang="ts">
	import { onMount } from 'svelte';
	import { createFolderStructure } from '🍎/configs/desktop/desktop-items.ts';
	import { apps } from '🍎/state/apps.svelte.ts';
	import { finderState } from '🍎/state/finder.svelte.ts';

	// Başlangıçta hangi klasör açılacak
	let { initialFolder = 'desktop' }: { initialFolder?: string } = $props();

	let currentFolder = $state(initialFolder);
	let folderHistory = $state<string[]>([initialFolder]);
	let historyIndex = $state(0);

	// Selection state
	let selectedItemId = $state(null as string | null);
	let isMouseDown = $state(false);

	// Mount olduğunda localStorage'dan initial folder'ı kontrol et
	onMount(() => {
		const storedFolder = localStorage.getItem('finder-initial-folder');
		if (storedFolder && folderStructure[storedFolder]) {
			currentFolder = storedFolder;
			folderHistory = [storedFolder];
			historyIndex = 0;
			// Kullandıktan sonra temizle
			localStorage.removeItem('finder-initial-folder');
		}
	});

	// Finder state'ini dinle - desktop'tan yeni klasör açılması için
	let lastRequestId = 0;
	$effect(() => {
		if (finderState.requestedFolder && finderState.requestId > lastRequestId) {
			lastRequestId = finderState.requestId;

			if (folderStructure[finderState.requestedFolder]) {
				navigateToFolder(finderState.requestedFolder);
			}

			// Request'i temizle
			finderState.requestedFolder = null;
		}
	});

	// Dinamik folder structure oluştur
	const folderStructure = $derived(createFolderStructure());

	function navigateToFolder(folderId: string) {
		if (folderStructure[folderId]) {
			currentFolder = folderId;

			// History yönetimi
			if (historyIndex < folderHistory.length - 1) {
				folderHistory = folderHistory.slice(0, historyIndex + 1);
			}
			folderHistory.push(folderId);
			historyIndex = folderHistory.length - 1;
		}
	}

	function goBack() {
		if (historyIndex > 0) {
			historyIndex--;
			currentFolder = folderHistory[historyIndex];
		}
	}

	function goForward() {
		if (historyIndex < folderHistory.length - 1) {
			historyIndex++;
			currentFolder = folderHistory[historyIndex];
		}
	}

	function goToParent() {
		const current = folderStructure[currentFolder];
		if (current?.parent) {
			navigateToFolder(current.parent);
		}
	}

	function showProjectDetails(project: any) {
		// Proje detaylarını yeni pencerede aç
		import('🍎/state/project-details.svelte.ts').then(({ projectDetailsState }) => {
			projectDetailsState.currentProject = project;
			apps.open.project_details = true;
			apps.active = 'project_details';
		});
	}

	function showExperienceDetails(experience: any) {
		// Experience detaylarını yeni pencerede aç
		import('🍎/state/experience-details.svelte.ts').then(({ experienceDetailsState }) => {
			experienceDetailsState.currentExperience = experience;
			apps.open.experience_details = true;
			apps.active = 'experience_details';
		});
	}

	function openTextFile(filePath: string) {
		// Text dosyasını notes ile aç
		import('🍎/state/notes.svelte.ts').then(({ textViewerState }) => {
			textViewerState.currentFilePath = filePath;
			apps.open.notes = true;
			apps.z_indices.notes = apps.active_z_index + 1;
			apps.active_z_index += 1;
			apps.active = 'notes';
		});
	}

	function handleItemMouseDown(event: MouseEvent, item: any) {
		event.preventDefault();
		isMouseDown = true;
		selectedItemId = item.id;
	}

	function handleItemMouseUp() {
		isMouseDown = false;
	}

	function handleClickOutside() {
		selectedItemId = null;
	}

	onMount(() => {
		function handleGlobalMouseUp() {
			isMouseDown = false;
		}

		function handleGlobalClick(event: MouseEvent) {
			const finderGrid = document.querySelector('.finder-grid');
			if (finderGrid && !finderGrid.contains(event.target as Node)) {
				selectedItemId = null;
			}
		}

		document.addEventListener('mouseup', handleGlobalMouseUp);
		document.addEventListener('click', handleGlobalClick);

		return () => {
			document.removeEventListener('mouseup', handleGlobalMouseUp);
			document.removeEventListener('click', handleGlobalClick);
		};
	});

	function handleItemDoubleClick(item: any) {
		if (item.type === 'folder') {
			navigateToFolder(item.id);
		} else if (item.type === 'file') {
			if (item.fileType === 'pdf' && item.path) {
				// PDF dosyalarını PDF Viewer app'i ile aç
				apps.open.pdf_viewer = true;
				apps.active = 'pdf_viewer';
			} else if (item.fileType === 'project' && item.data) {
				// Proje detaylarını göster
				showProjectDetails(item.data);
			} else if (item.fileType === 'experience' && item.data) {
				// Experience detaylarını göster
				showExperienceDetails(item.data);
			} else if ((item.fileType === 'txt' || item.fileType === 'document') && item.path) {
				// Text dosyasını Notes ile aç
				openTextFile(item.path);
			} else {
				// Diğer dosyalar için detay modal'ı göster
				console.log('Opening file:', item);
			}
		}
	}

	const currentFolderData = $derived(folderStructure[currentFolder]);
	const currentFolderItems = $derived(() => {
		const data = currentFolderData;
		if (!data?.items) return [];
		return typeof data.items === 'function' ? data.items() : data.items;
	});
	const canGoBack = $derived(historyIndex > 0);
	const canGoForward = $derived(historyIndex < folderHistory.length - 1);
	const canGoUp = $derived(currentFolderData?.parent != null);
</script>

<main class="finder">
	<!-- Toolbar -->
	<div class="finder-toolbar">
		<div class="finder-nav">
			<div class="nav-spacer"></div>
			<button
				class="nav-btn"
				class:disabled={!canGoBack}
				onclick={goBack}
				disabled={!canGoBack}
				title="Go Back"
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="m15 18-6-6 6-6" />
				</svg>
			</button>

			<button
				class="nav-btn"
				class:disabled={!canGoForward}
				onclick={goForward}
				disabled={!canGoForward}
				title="Go Forward"
			>
				<svg
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="m9 18 6-6-6-6" />
				</svg>
			</button>
		</div>

		<div class="finder-path">
			<span class="path-text">{currentFolderData?.name || 'Unknown'}</span>
		</div>

		<div class="finder-spacer"></div>
	</div>

	<!-- Content -->
	<div class="finder-content">
		<div class="finder-grid">
			{#each currentFolderItems() as item}
				<div
					class="finder-item {selectedItemId === item.id ? 'selected' : ''}"
					ondblclick={() => handleItemDoubleClick(item)}
					onmousedown={(e) => handleItemMouseDown(e, item)}
					onmouseup={handleItemMouseUp}
					title={item.description || item.name}
				>
					<div class="item-icon">
						{#if item.icon === 'pdf'}
							<div class="pdf-icon">
								<div class="pdf-icon-bg">
									<span class="pdf-text">PDF</span>
								</div>
							</div>
						{:else if item.fileType === 'project'}
							<div class="project-icon">
								<img src={item.icon} alt={item.name} class="project-image" />
								<div class="project-overlay">
									<svg
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
									>
										<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
										<polyline points="15,3 21,3 21,9" />
										<line x1="10" y1="14" x2="21" y2="3" />
									</svg>
								</div>
							</div>
						{:else if item.fileType === 'experience'}
							<div class="experience-icon">
								<img src={item.icon} alt={item.name} class="experience-image" />
								<div class="experience-overlay">
									<svg
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
									>
										<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
										<circle cx="12" cy="7" r="4" />
									</svg>
								</div>
							</div>
						{:else}
							<img src={item.icon} alt={item.name} />
						{/if}
					</div>
					<div class="item-name">{item.name}</div>
				</div>
			{/each}
		</div>
	</div>
</main>

<style>
	.finder {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		border-radius: 8px;
		overflow: hidden;
		position: relative;

		/* ContextMenu benzeri styling */
		background-color: hsla(var(--system-color-light-hsl), 0.3);

		/* ContextMenu benzeri backdrop filter */
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			border-radius: inherit;
			backdrop-filter: blur(15px);
			z-index: -1;
			transform: scale(0.996);
		}

		/* ContextMenu benzeri shadow */
		box-shadow: hsla(0, 0%, 0%, 0.3) 0px 0px 11px 0px;
	}

	.finder-toolbar {
		height: 52px;
		display: flex;
		align-items: center;
		padding: 0 80px; /* Traffic lights için yeterli alan */
		gap: 16px;
		flex-shrink: 0;
		position: relative;

		/* ContextMenu benzeri styling - daha subtle */
		background-color: hsla(var(--system-color-light-hsl), 0.4);
		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.1);

		/* Hafif backdrop filter */
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			backdrop-filter: blur(10px);
			z-index: -1;
		}
	}

	.finder-nav {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.nav-spacer {
		width: 8px; /* Traffic lights için ekstra alan */
	}

	.finder-spacer {
		flex: 1;
	}

	.nav-btn {
		width: 32px;
		height: 32px;
		border: none;
		border-radius: 6px;
		background: transparent;
		color: hsla(var(--system-color-dark-hsl), 0.7);
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.2s ease;

		&:hover:not(.disabled) {
			background: hsla(var(--system-color-dark-hsl), 0.1);
			color: hsla(var(--system-color-dark-hsl), 0.9);
		}

		&:active:not(.disabled) {
			transform: scale(0.95);
		}

		&.disabled {
			opacity: 0.4;
			cursor: not-allowed;
		}
	}

	.finder-path {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.path-text {
		font-size: 14px;
		font-weight: 500;
		color: hsla(var(--system-color-dark-hsl), 0.9);
	}

	.finder-content {
		flex: 1;
		padding: 20px;
		overflow-y: auto;
		position: relative;

		/* ContextMenu benzeri styling - daha transparent */
		background-color: hsla(var(--system-color-light-hsl), 0.2);

		/* Hafif backdrop filter */
		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			backdrop-filter: blur(8px);
			z-index: -1;
		}
	}

	.finder-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
		gap: 12px;
	}

	.finder-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
		padding: 8px 6px;
		border-radius: 6px;
		cursor: pointer;
		transition: background-color 0.1s ease;
		position: relative;
		user-select: none;

		/* Hover efekti kaldırıldı */

		&.selected {
			.item-icon {
				background: var(--system-color-primary);
				border-radius: 6px;
				padding: 4px;
			}

			.item-name {
				background: var(--system-color-primary);
				color: white;
				font-weight: 500;
				border-radius: 4px;
				padding: 2px 6px;
			}
		}

		&:active {
			.item-icon {
				background: var(--system-color-primary);
				border-radius: 6px;
				padding: 4px;
				opacity: 0.8;
			}
		}
	}

	.item-icon {
		width: 80px;
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.item-icon img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.15));
	}

	.pdf-icon {
		width: 64px;
		height: 64px;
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

	.project-icon {
		width: 80px;
		height: 50px;
		position: relative;
		border-radius: 8px;
		overflow: hidden;
		cursor: pointer;
		transition: transform 0.15s ease;

		/* Daha subtle hover efekti */
		&:hover {
			transform: scale(1.02);
		}

		&:hover .project-overlay {
			opacity: 0.7;
		}
	}

	.project-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 8px;
	}

	.project-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.6);
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0;
		transition: opacity 0.2s ease;
		color: white;
	}

	.experience-icon {
		width: 80px;
		height: 50px;
		position: relative;
		border-radius: 8px;
		overflow: hidden;
		cursor: pointer;
		transition: transform 0.15s ease;

		/* Daha subtle hover efekti */
		&:hover {
			transform: scale(1.02);
		}

		&:hover .experience-overlay {
			opacity: 0.7;
		}
	}

	.experience-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 8px;
	}

	.experience-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.6);
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0;
		transition: opacity 0.2s ease;
		color: white;
	}

	.item-name {
		font-size: 11px;
		font-weight: 400;
		color: hsla(var(--system-color-dark-hsl), 0.9);
		text-align: center;
		max-width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		line-height: 1.2;
	}
</style>
