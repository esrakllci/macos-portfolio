<script lang="ts">
	import { projectDetailsState } from '🍎/state/project-details.svelte.ts';

	function openLink(url: string) {
		window.open(url, '_blank');
	}

	function parseTextWithLinks(text: string) {
		const urlRegex = /(https?:\/\/[^\s]+)/g;
		const parts = text.split(urlRegex);

		return parts.map((part, index) => {
			if (urlRegex.test(part)) {
				return {
					type: 'link',
					content: part,
					url: part,
				};
			} else {
				return {
					type: 'text',
					content: part,
				};
			}
		});
	}
</script>

<main class="project-viewer">
	{#if projectDetailsState.currentProject}
		<!-- Toolbar like PDF viewer -->
		<div class="project-toolbar">
			<div class="toolbar-spacer"></div>
			<div class="project-info">
				<span class="project-title-toolbar">{projectDetailsState.currentProject.name}</span>
			</div>
			<div class="toolbar-spacer"></div>
		</div>

		<!-- Content area -->
		<div class="project-content">
			<div class="project-scroll">
				<!-- Header with image and title -->
				<div class="content-header">
					<div class="project-image-container">
						<img
							src={projectDetailsState.currentProject.image}
							alt={projectDetailsState.currentProject.name}
							class="project-image"
						/>
					</div>
					<div class="project-title-section">
						<h1 class="project-title">{projectDetailsState.currentProject.name}</h1>
					</div>
				</div>

				<!-- Content sections -->
				<div class="content-body">
					<section class="content-section">
						<h2 class="section-title">Description</h2>
						<p class="section-content">
							{#each parseTextWithLinks(projectDetailsState.currentProject.description) as part}
								{#if part.type === 'link'}
									<button class="inline-link" onclick={() => openLink(part.url)}>
										{part.content}
									</button>
								{:else}
									{part.content}
								{/if}
							{/each}
						</p>
					</section>

					<section class="content-section">
						<h2 class="section-title">Technologies</h2>
						<div class="tech-list">
							{#each projectDetailsState.currentProject.tags as tag}
								<span class="tech-item">{tag.name}</span>
							{/each}
						</div>
					</section>

					<section class="content-section">
						<h2 class="section-title">Links</h2>
						<div class="links-list">
							{#if projectDetailsState.currentProject.website_link}
								<button
									class="action-button primary"
									onclick={() => openLink(projectDetailsState.currentProject.website_link)}
								>
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
									>
										<circle cx="12" cy="12" r="10" />
										<line x1="2" y1="12" x2="22" y2="12" />
										<path d="m5 3 14 18M5 21 19 3" />
									</svg>
									View Live Website
								</button>
							{/if}

							{#if projectDetailsState.currentProject.source_code_link}
								<button
									class="action-button secondary"
									onclick={() => openLink(projectDetailsState.currentProject.source_code_link)}
								>
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2"
									>
										<path
											d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
										/>
									</svg>
									Source Code
								</button>
							{/if}

							{#if projectDetailsState.currentProject.additional_links}
								{#each projectDetailsState.currentProject.additional_links as link}
									<button class="action-button secondary" onclick={() => openLink(link.url)}>
										<svg
											width="14"
											height="14"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
										>
											<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
											<polyline points="15,3 21,3 21,9" />
											<line x1="10" y1="14" x2="21" y2="3" />
										</svg>
										{link.name}
									</button>
								{/each}
							{/if}
						</div>
					</section>
				</div>
			</div>
		</div>
	{:else}
		<div class="project-toolbar">
			<div class="toolbar-spacer"></div>
			<div class="project-info">
				<span class="project-title-toolbar">Project Details</span>
			</div>
			<div class="toolbar-spacer"></div>
		</div>
		<div class="project-content">
			<div class="empty-state">
				<svg
					width="48"
					height="48"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1"
				>
					<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
					<polyline points="14,2 14,8 20,8" />
				</svg>
				<h3>No Project Selected</h3>
				<p>Select a project from the Projects folder to view details</p>
			</div>
		</div>
	{/if}
</main>

<style>
	/* Main container - modern macOS styling */
	.project-viewer {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		background: hsla(var(--system-color-light-hsl), 0.3);
		border-radius: 8px;
		overflow: hidden;
		backdrop-filter: blur(15px);
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
	}

	/* Toolbar - modern macOS styling */
	.project-toolbar {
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

	.toolbar-spacer {
		flex: 1;
	}

	.project-info {
		display: flex;
		align-items: center;
		justify-content: center;
		flex: 0 0 auto;
	}

	.project-title-toolbar {
		font-size: 14px;
		font-weight: 500;
		color: hsla(var(--system-color-dark-hsl), 0.8);
		text-align: center;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 250px;
	}

	/* Content area - modern macOS styling */
	.project-content {
		flex: 1;
		position: relative;
		background: hsla(var(--system-color-light-hsl), 0.1);
		overflow: hidden;
	}

	.project-scroll {
		height: 100%;
		overflow-y: auto;
		padding: 32px;
	}

	/* Content styling */
	.content-header {
		display: flex;
		align-items: flex-start;
		gap: 24px;
		margin-bottom: 32px;
		padding-bottom: 24px;
		border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.2);
	}

	.project-image-container {
		flex-shrink: 0;
	}

	.project-image {
		width: 120px;
		height: 80px;
		object-fit: cover;
		border-radius: 8px;
		border: 1px solid hsla(var(--system-color-dark-hsl), 0.2);
		box-shadow: 0 1px 3px hsla(var(--system-color-dark-hsl), 0.1);
	}

	.project-title-section {
		flex: 1;
		min-width: 0;
	}

	.project-title {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 600;
		color: hsla(var(--system-color-dark-hsl), 0.9);
		line-height: 1.3;
	}

	.content-body {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.content-section {
		background: hsla(var(--system-color-light-hsl), 0.4);
		backdrop-filter: blur(10px);
		padding: 20px;
		border-radius: 8px;
		border: 1px solid hsla(var(--system-color-dark-hsl), 0.1);
	}

	.section-title {
		margin: 0 0 12px 0;
		font-size: 0.9rem;
		font-weight: 600;
		color: hsla(var(--system-color-dark-hsl), 0.9);
	}

	.section-content {
		margin: 0;
		line-height: 1.6;
		color: hsla(var(--system-color-dark-hsl), 0.7);
		font-size: 0.875rem;
	}

	.inline-link {
		background: none;
		border: none;
		color: hsla(var(--system-color-primary-hsl), 1);
		text-decoration: underline;
		cursor: pointer;
		font-size: inherit;
		font-family: inherit;
		padding: 0;
		margin: 0;
		display: inline;

		&:hover {
			color: hsla(var(--system-color-primary-hsl), 0.8);
			text-decoration: underline;
		}

		&:active {
			color: hsla(var(--system-color-primary-hsl), 0.6);
		}
	}

	.tech-list {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.tech-item {
		padding: 4px 10px;
		border-radius: 12px;
		font-size: 0.75rem;
		font-weight: 500;
		background: hsla(var(--system-color-dark-hsl), 0.1);
		color: hsla(var(--system-color-dark-hsl), 0.8);
		border: 1px solid hsla(var(--system-color-dark-hsl), 0.2);
	}

	.links-list {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.action-button {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 8px 14px;
		border-radius: 6px;
		font-size: 0.8rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.15s ease;
		text-decoration: none;
		border: 1px solid;
	}

	.action-button.primary {
		background: hsla(var(--system-color-primary-hsl), 1);
		color: white;
		border-color: hsla(var(--system-color-primary-hsl), 1);
	}

	.action-button.primary:hover {
		background: hsla(var(--system-color-primary-hsl), 0.8);
		border-color: hsla(var(--system-color-primary-hsl), 0.8);
	}

	.action-button.secondary {
		background: hsla(var(--system-color-light-hsl), 0.6);
		color: hsla(var(--system-color-dark-hsl), 0.8);
		border-color: hsla(var(--system-color-dark-hsl), 0.2);
	}

	.action-button.secondary:hover {
		background: hsla(var(--system-color-light-hsl), 0.8);
		border-color: hsla(var(--system-color-dark-hsl), 0.3);
	}

	/* Empty state */
	.empty-state {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
		color: hsla(var(--system-color-dark-hsl), 0.6);
		text-align: center;
	}

	.empty-state svg {
		color: hsla(var(--system-color-dark-hsl), 0.4);
	}

	.empty-state h3 {
		margin: 0;
		font-size: 1.1rem;
		font-weight: 600;
		color: hsla(var(--system-color-dark-hsl), 0.8);
	}

	.empty-state p {
		margin: 0;
		font-size: 0.875rem;
		color: hsla(var(--system-color-dark-hsl), 0.6);
	}
</style>
