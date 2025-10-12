<script lang="ts">
	import { onMount } from 'svelte';
	import { textViewerState } from '🍎/state/notes.svelte.ts';

	let textContent = $state('');
	let isLoading = $state(true);
	let error = $state(false);
	let isEditing = $state(false);
	let hasChanges = $state(false);
	let isSaving = $state(false);

	// Get file name for display
	const fileName = $derived(textViewerState.currentFilePath?.split('/').pop() || 'Untitled');
	const isReadOnly = $derived(
		fileName.endsWith('.pdf') || fileName.endsWith('.jpg') || fileName.endsWith('.png'),
	);

	async function loadTextFile() {
		if (!textViewerState.currentFilePath) return;

		try {
			isLoading = true;
			error = false;

			const response = await fetch(textViewerState.currentFilePath);
			if (!response.ok) {
				throw new Error('Failed to load file');
			}

			textContent = await response.text();
			hasChanges = false;
		} catch (err) {
			console.error('Error loading text file:', err);
			error = true;
			textContent = 'Error loading file content.';
		} finally {
			isLoading = false;
		}
	}

	async function saveFile() {
		if (!textViewerState.currentFilePath || !hasChanges) return;

		try {
			isSaving = true;

			// Simulate save - in a real app, this would call an API
			await new Promise((resolve) => setTimeout(resolve, 500));

			// For demo purposes, we'll just clear the changes flag
			hasChanges = false;

			console.log('File saved:', textViewerState.currentFilePath);
		} catch (err) {
			console.error('Error saving file:', err);
		} finally {
			isSaving = false;
		}
	}

	function toggleEdit() {
		if (isReadOnly) return;
		isEditing = !isEditing;
		if (!isEditing && hasChanges) {
			// Auto-save when exiting edit mode
			saveFile();
		}
	}

	function handleTextChange() {
		hasChanges = true;
	}

	function handleKeyDown(event: KeyboardEvent) {
		// Cmd+S or Ctrl+S to save
		if ((event.metaKey || event.ctrlKey) && event.key === 's') {
			event.preventDefault();
			saveFile();
		}
		// Cmd+E or Ctrl+E to toggle edit mode
		if ((event.metaKey || event.ctrlKey) && event.key === 'e') {
			event.preventDefault();
			toggleEdit();
		}
	}

	// Watch for file path changes
	$effect(() => {
		if (textViewerState.currentFilePath) {
			loadTextFile();
		}
	});

	onMount(() => {
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	});
</script>

<main class="notes-app">
	<!-- Toolbar -->
	<div class="notes-toolbar">
		<div class="toolbar-left">
			<button
				class="toolbar-btn"
				onclick={toggleEdit}
				disabled={isReadOnly}
				title={isEditing ? 'View Mode (⌘E)' : 'Edit Mode (⌘E)'}
			>
				{#if isEditing}
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
						<circle cx="12" cy="12" r="3" />
					</svg>
					View
				{:else}
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
					</svg>
					Edit
				{/if}
			</button>

			{#if isEditing && hasChanges}
				<button
					class="toolbar-btn save-btn"
					onclick={saveFile}
					disabled={isSaving}
					title="Save (⌘S)"
				>
					{#if isSaving}
						<div class="spinner"></div>
						Saving...
					{:else}
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
							<polyline points="17,21 17,13 7,13 7,21" />
							<polyline points="7,3 7,8 15,8" />
						</svg>
						Save
					{/if}
				</button>
			{/if}
		</div>

		<div class="toolbar-center">
			<span class="file-title">
				{fileName}
				{#if hasChanges}<span class="unsaved-indicator">•</span>{/if}
			</span>
		</div>

		<div class="toolbar-right">
			{#if isEditing}
				<span class="mode-indicator editing">Editing</span>
			{:else}
				<span class="mode-indicator viewing">Viewing</span>
			{/if}
		</div>
	</div>

	<!-- Content area -->
	<div class="notes-content">
		{#if isLoading}
			<div class="notes-loading">
				<div class="loading-spinner"></div>
				<span>Loading file...</span>
			</div>
		{:else if error}
			<div class="notes-error">
				<svg
					width="48"
					height="48"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<circle cx="12" cy="12" r="10" />
					<line x1="15" y1="9" x2="9" y2="15" />
					<line x1="9" y1="9" x2="15" y2="15" />
				</svg>
				<span>Failed to load file</span>
			</div>
		{:else}
			<div class="text-container">
				{#if isEditing}
					<textarea
						bind:value={textContent}
						oninput={handleTextChange}
						class="text-editor"
						placeholder="Start typing..."
						spellcheck="true"
					></textarea>
				{:else}
					<pre class="text-display">{textContent}</pre>
				{/if}
			</div>
		{/if}
	</div>
</main>

<style>
	.notes-app {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		background: hsla(var(--system-color-light-hsl), 0.3);
		border-radius: 8px;
		overflow: hidden;
		backdrop-filter: blur(15px);
	}

	.notes-toolbar {
		height: 50px;
		background: hsla(var(--system-color-light-hsl), 0.2);
		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.1);
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px 0 80px; /* Sol tarafta traffic lights için 80px boşluk */
		flex-shrink: 0;
		backdrop-filter: blur(10px);
	}

	.toolbar-left,
	.toolbar-right {
		display: flex;
		align-items: center;
		gap: 8px;
		flex: 1;
	}

	.toolbar-right {
		justify-content: flex-end;
	}

	.toolbar-center {
		display: flex;
		align-items: center;
		justify-content: center;
		flex: 1;
	}

	.toolbar-btn {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 6px 12px;
		background: hsla(var(--system-color-light-hsl), 0.1);
		border: 1px solid hsla(var(--system-color-dark-hsl), 0.2);
		border-radius: 6px;
		color: hsla(var(--system-color-dark-hsl), 0.8);
		font-size: 13px;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;

		&:hover:not(:disabled) {
			background: hsla(var(--system-color-primary-hsl), 0.1);
			border-color: hsla(var(--system-color-primary-hsl), 0.3);
		}

		&:disabled {
			opacity: 0.5;
			cursor: not-allowed;
		}
	}

	.save-btn {
		background: hsla(var(--system-color-primary-hsl), 0.1);
		border-color: hsla(var(--system-color-primary-hsl), 0.3);
		color: hsla(var(--system-color-primary-hsl), 1);
	}

	.file-title {
		font-size: 14px;
		font-weight: 500;
		color: hsla(var(--system-color-dark-hsl), 0.8);
		display: flex;
		align-items: center;
		gap: 4px;
	}

	.unsaved-indicator {
		color: hsla(var(--system-color-primary-hsl), 1);
		font-size: 18px;
		line-height: 1;
	}

	.mode-indicator {
		font-size: 12px;
		padding: 4px 8px;
		border-radius: 12px;
		font-weight: 500;

		&.editing {
			background: hsla(var(--system-color-primary-hsl), 0.1);
			color: hsla(var(--system-color-primary-hsl), 1);
			border: 1px solid hsla(var(--system-color-primary-hsl), 0.3);
		}

		&.viewing {
			background: hsla(var(--system-color-dark-hsl), 0.1);
			color: hsla(var(--system-color-dark-hsl), 0.6);
			border: 1px solid hsla(var(--system-color-dark-hsl), 0.2);
		}
	}

	.notes-content {
		flex: 1;
		position: relative;
		background: hsla(var(--system-color-light-hsl), 0.1);
		overflow: hidden;
	}

	.text-container {
		width: 100%;
		height: 100%;
		position: relative;
	}

	.text-editor {
		width: 100%;
		height: 100%;
		padding: 20px;
		border: none;
		background: transparent;
		color: hsla(var(--system-color-dark-hsl), 0.9);
		font-family: 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace;
		font-size: 14px;
		line-height: 1.6;
		resize: none;
		outline: none;

		&::placeholder {
			color: hsla(var(--system-color-dark-hsl), 0.4);
		}
	}

	.text-display {
		width: 100%;
		height: 100%;
		padding: 20px;
		margin: 0;
		overflow: auto;
		white-space: pre-wrap;
		word-wrap: break-word;
		color: hsla(var(--system-color-dark-hsl), 0.9);
		font-family: 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace;
		font-size: 14px;
		line-height: 1.6;
		background: transparent;
	}

	.notes-loading,
	.notes-error {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
		color: hsla(var(--system-color-dark-hsl), 0.6);
	}

	.loading-spinner {
		width: 32px;
		height: 32px;
		border: 3px solid hsla(var(--system-color-dark-hsl), 0.1);
		border-top: 3px solid hsla(var(--system-color-primary-hsl), 1);
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}

	.spinner {
		width: 14px;
		height: 14px;
		border: 2px solid hsla(var(--system-color-primary-hsl), 0.2);
		border-top: 2px solid hsla(var(--system-color-primary-hsl), 1);
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	.notes-error svg {
		color: hsla(var(--system-color-primary-hsl), 0.7);
	}
</style>
