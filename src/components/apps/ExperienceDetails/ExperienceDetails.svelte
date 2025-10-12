<script lang="ts">
	import { experienceDetailsState } from '🍎/state/experience-details.svelte.ts';

	function openLink(url: string) {
		window.open(url, '_blank');
	}

	function parseTextWithLinks(text: string) {
		// URL regex - http/https linkleri yakalayalım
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

<main class="experience-viewer">
	{#if experienceDetailsState.currentExperience}
		<!-- Toolbar like PDF viewer -->
		<div class="experience-toolbar">
			<div class="toolbar-spacer"></div>
			<div class="experience-info">
				<span class="experience-title-toolbar"
					>{experienceDetailsState.currentExperience.company_name}</span
				>
			</div>
			<div class="toolbar-spacer"></div>
		</div>

		<!-- Content area -->
		<div class="experience-content">
			<div class="experience-scroll">
				<!-- Header with image and title -->
				<div class="content-header">
					<div class="experience-image-container">
						<img
							src={experienceDetailsState.currentExperience.icon}
							alt={experienceDetailsState.currentExperience.company_name}
							class="experience-image"
						/>
					</div>
					<div class="experience-title-section">
						<h1 class="experience-title">{experienceDetailsState.currentExperience.title}</h1>
						<h2 class="company-name">{experienceDetailsState.currentExperience.company_name}</h2>
						<div class="experience-meta">
							<span class="date">{experienceDetailsState.currentExperience.date}</span>
							<span class="work-type">{experienceDetailsState.currentExperience.workType}</span>
						</div>
					</div>
				</div>

				<!-- Content sections -->
				<div class="content-body">
					<section class="content-section">
						<h2 class="section-title">Description</h2>
						<p class="section-content">{experienceDetailsState.currentExperience.description}</p>
					</section>

					<section class="content-section">
						<h2 class="section-title">Key Contributions & Achievements</h2>
						<div class="points-list">
							{#each experienceDetailsState.currentExperience.points as point}
								{#if point.trim()}
									<p class="point-item">
										{#each parseTextWithLinks(point) as part}
											{#if part.type === 'link'}
												<button class="inline-link" onclick={() => openLink(part.url)}>
													{part.content}
												</button>
											{:else}
												{part.content}
											{/if}
										{/each}
									</p>
								{:else}
									<div class="point-spacer"></div>
								{/if}
							{/each}
						</div>
					</section>

					<section class="content-section">
						<h2 class="section-title">Technologies</h2>
						<div class="tech-list">
							{#each experienceDetailsState.currentExperience.technologies as tech}
								<span class="tech-item">{tech}</span>
							{/each}
						</div>
					</section>

					<section class="content-section">
						<h2 class="section-title">Company</h2>
						<div class="links-list">
							<button
								class="action-button primary"
								onclick={() => openLink(experienceDetailsState.currentExperience.company_link)}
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
										d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
									/>
									<rect width="4" height="12" x="2" y="9" />
									<circle cx="4" cy="4" r="2" />
								</svg>
								View Company Profile
							</button>
						</div>
					</section>
				</div>
			</div>
		</div>
	{:else}
		<div class="experience-toolbar">
			<div class="toolbar-spacer"></div>
			<div class="experience-info">
				<span class="experience-title-toolbar">Experience Details</span>
			</div>
			<div class="toolbar-spacer"></div>
		</div>
		<div class="experience-content">
			<div class="empty-state">
				<svg
					width="48"
					height="48"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1"
				>
					<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
					<circle cx="12" cy="7" r="4" />
				</svg>
				<h3>No Experience Selected</h3>
				<p>Select an experience from the Work Experience folder to view details</p>
			</div>
		</div>
	{/if}
</main>

<style>
	/* Main container - modern macOS styling */
	.experience-viewer {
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
	.experience-toolbar {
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

	.experience-info {
		display: flex;
		align-items: center;
		justify-content: center;
		flex: 0 0 auto;
	}

	.experience-title-toolbar {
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
	.experience-content {
		flex: 1;
		position: relative;
		background: hsla(var(--system-color-light-hsl), 0.1);
		overflow: hidden;
	}

	.experience-scroll {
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

	.experience-image-container {
		flex-shrink: 0;
	}

	.experience-image {
		width: 100px;
		height: 100px;
		object-fit: cover;
		border-radius: 12px;
		border: 1px solid #e5e5ea;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.experience-title-section {
		flex: 1;
		min-width: 0;
	}

	.experience-title {
		margin: 0 0 4px 0;
		font-size: 1.5rem;
		font-weight: 600;
		color: hsla(var(--system-color-dark-hsl), 0.9);
		line-height: 1.3;
	}

	.company-name {
		margin: 0 0 8px 0;
		font-size: 1.1rem;
		font-weight: 500;
		color: hsla(var(--system-color-dark-hsl), 0.7);
		line-height: 1.3;
	}

	.experience-meta {
		display: flex;
		gap: 16px;
		font-size: 0.875rem;
		color: hsla(var(--system-color-dark-hsl), 0.6);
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

	.points-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.point-item {
		margin: 0;
		line-height: 1.6;
		color: hsla(var(--system-color-dark-hsl), 0.7);
		font-size: 0.875rem;
	}

	.point-spacer {
		height: 8px;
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
