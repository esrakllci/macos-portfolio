<script lang="ts">
	import { onMount } from 'svelte';
	
	export let pdfPath: string = '';
	
	let pdfContainer: HTMLElement;
	let isLoading = true;
	let error = false;
	
	onMount(() => {
		if (pdfPath) {
			loadPDF();
		}
	});
	
	function loadPDF() {
		isLoading = false;
		// PDF iframe ile yükle
	}
	
	function handleLoad() {
		isLoading = false;
		error = false;
	}
	
	function handleError() {
		isLoading = false;
		error = true;
	}
</script>

<main class="pdf-viewer">
	<div class="pdf-toolbar">
		<div class="pdf-spacer"></div>
		<div class="pdf-info">
			<span class="pdf-title">{pdfPath?.split('/').pop() || 'PDF Document'}</span>
		</div>
		<div class="pdf-spacer"></div>
	</div>
	
	<div class="pdf-content">
		{#if isLoading}
			<div class="pdf-loading">
				<div class="loading-spinner"></div>
				<span>Loading PDF...</span>
			</div>
		{:else if error}
			<div class="pdf-error">
				<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<circle cx="12" cy="12" r="10"/>
					<line x1="15" y1="9" x2="9" y2="15"/>
					<line x1="9" y1="9" x2="15" y2="15"/>
				</svg>
				<span>Failed to load PDF</span>
			</div>
		{:else}
			<iframe
				src={`https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(window.location.origin + pdfPath)}`}
				title="PDF Viewer"
				width="100%"
				height="100%"
				on:load={handleLoad}
				on:error={handleError}
			></iframe>
		{/if}
	</div>
</main>

<style>
	.pdf-viewer {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		background: hsla(var(--system-color-light-hsl), 0.3);
		border-radius: 8px;
		overflow: hidden;
		backdrop-filter: blur(15px);
	}
	
	.pdf-toolbar {
		height: 50px;
		background: hsla(var(--system-color-light-hsl), 0.2);
		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.1);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0 16px 0 80px; /* Traffic lights için sol tarafta boşluk */
		flex-shrink: 0;
		backdrop-filter: blur(10px);
	}
	
	.pdf-spacer {
		flex: 1;
	}
	
	.pdf-info {
		display: flex;
		align-items: center;
		justify-content: center;
		flex: 0 0 auto;
	}
	
	.pdf-title {
		font-size: 14px;
		font-weight: 500;
		color: hsla(var(--system-color-dark-hsl), 0.8);
		text-align: center;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 250px;
	}
	
	.pdf-content {
		flex: 1;
		position: relative;
		background: hsla(var(--system-color-light-hsl), 0.1);
		overflow: hidden;
	}
	
	.pdf-content iframe {
		border: none;
		border-radius: 0 0 8px 8px;
		display: block;
		width: 100%;
		height: 100%;
	}
	
	.pdf-loading,
	.pdf-error {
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
	
	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}
	
	.pdf-error svg {
		color: hsla(var(--system-color-primary-hsl), 0.7);
	}
</style>
