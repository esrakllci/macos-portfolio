<script lang="ts">
	import { onMount } from 'svelte';

	export let type: 'restart' | 'shutdown' = 'restart';
	export let onConfirm: () => void = () => {};
	export let onCancel: () => void = () => {};

	let dialog: HTMLDialogElement;
	let countdown = 60;
	let countdownInterval: ReturnType<typeof setInterval>;
	let isVisible = false;

	export function show() {
		isVisible = true;
		countdown = 60;
		startCountdown();
		dialog?.showModal();
	}

	export function hide() {
		isVisible = false;
		stopCountdown();
		dialog?.close();
	}

	function startCountdown() {
		countdownInterval = setInterval(() => {
			countdown--;
			if (countdown <= 0) {
				handleConfirm();
			}
		}, 1000);
	}

	function stopCountdown() {
		if (countdownInterval) {
			clearInterval(countdownInterval);
		}
	}

	function handleConfirm() {
		stopCountdown();
		hide();
		onConfirm();
	}

	function handleCancel() {
		stopCountdown();
		hide();
		onCancel();
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			handleCancel();
		} else if (e.key === 'Enter') {
			handleConfirm();
		}
	}

	onMount(() => {
		return () => stopCountdown();
	});

	const actionText = type === 'restart' ? 'restart' : 'shut down';
	const actionTitle = type === 'restart' ? 'Restart' : 'Shut Down';
</script>

<dialog bind:this={dialog} class="power-dialog" onkeydown={handleKeydown}>
	<div
		class="dialog-backdrop"
		onclick={handleCancel}
		onkeydown={(e) => e.key === 'Escape' && handleCancel()}
		role="button"
		tabindex="-1"
		aria-label="Close dialog"
	></div>
	<div class="dialog-content">
		<div class="icon-section">
			{#if type === 'restart'}
				<div class="restart-icon">
					<svg
						width="64"
						height="64"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
					>
						<path d="M23 4v6h-6" />
						<path d="M1 20v-6h6" />
						<path d="m3.51 9a9 9 0 0 1 14.85-3.36L23 10" />
						<path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
					</svg>
				</div>
			{:else}
				<div class="shutdown-icon">
					<svg
						width="64"
						height="64"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
					>
						<path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
						<line x1="12" y1="2" x2="12" y2="12" />
					</svg>
				</div>
			{/if}
		</div>

		<div class="message-section">
			<h2>Are you sure you want to {actionText} your computer now?</h2>
			<p>If you do nothing, the computer will {actionText} automatically in {countdown} seconds.</p>
		</div>

		<div class="button-section">
			<button class="cancel-btn" onclick={handleCancel}> Cancel </button>
			<button class="confirm-btn" onclick={handleConfirm}>
				{actionTitle}
			</button>
		</div>
	</div>
</dialog>

<style>
	.power-dialog {
		padding: 0;
		border: none;
		border-radius: 12px;
		background: transparent;
		backdrop-filter: blur(20px);
		box-shadow:
			0 25px 50px -12px rgba(0, 0, 0, 0.4),
			0 0 0 1px rgba(255, 255, 255, 0.1);
		animation: dialogAppear 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
	}

	.power-dialog::backdrop {
		background: rgba(0, 0, 0, 0.6);
		backdrop-filter: blur(8px);
	}

	.dialog-backdrop {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: -1;
	}

	.dialog-content {
		background: rgba(240, 240, 240, 0.95);
		border-radius: 12px;
		padding: 2.5rem;
		min-width: 400px;
		max-width: 500px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.5rem;
		backdrop-filter: blur(20px);
		border: 1px solid rgba(255, 255, 255, 0.2);
	}

	.icon-section {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.restart-icon,
	.shutdown-icon {
		width: 80px;
		height: 80px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--system-color-primary);
		color: var(--system-color-primary-contrast);
		box-shadow: 0 8px 32px hsla(var(--system-color-primary-hsl), 0.4);
	}

	.shutdown-icon {
		background: #ff3b30;
		color: white;
		box-shadow: 0 8px 32px rgba(255, 59, 48, 0.4);
	}

	.message-section {
		text-align: center;
		color: #333;
	}

	.message-section h2 {
		font-size: 1.25rem;
		font-weight: 600;
		margin: 0 0 0.75rem 0;
		line-height: 1.4;
		color: #1d1d1f;
	}

	.message-section p {
		font-size: 0.9rem;
		margin: 0;
		line-height: 1.5;
		color: #666;
		font-weight: 400;
	}

	.button-section {
		display: flex;
		gap: 1rem;
		width: 100%;
		justify-content: center;
		margin-top: 0.5rem;
	}

	.cancel-btn,
	.confirm-btn {
		padding: 0.75rem 2rem;
		border-radius: 8px;
		font-size: 0.9rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
		border: none;
		min-width: 100px;
	}

	.cancel-btn {
		background: rgba(0, 0, 0, 0.05);
		color: #333;
		border: 1px solid rgba(0, 0, 0, 0.1);
	}

	.cancel-btn:hover {
		background: rgba(0, 0, 0, 0.1);
	}

	.confirm-btn {
		background: var(--system-color-primary);
		color: var(--system-color-primary-contrast);
		box-shadow: 0 2px 8px hsla(var(--system-color-primary-hsl), 0.3);
	}

	.confirm-btn:hover {
		background: hsla(var(--system-color-primary-hsl), 0.8);
		box-shadow: 0 4px 12px hsla(var(--system-color-primary-hsl), 0.4);
	}

	.confirm-btn:active {
		transform: translateY(1px);
	}

	@keyframes dialogAppear {
		from {
			opacity: 0;
			transform: scale(0.9) translateY(-20px);
		}
		to {
			opacity: 1;
			transform: scale(1) translateY(0);
		}
	}

	/* Dark mode support */
	@media (prefers-color-scheme: dark) {
		.dialog-content {
			background: rgba(40, 40, 40, 0.95);
			border: 1px solid rgba(255, 255, 255, 0.1);
		}

		.message-section h2 {
			color: #f5f5f7;
		}

		.message-section p {
			color: #a1a1a6;
		}

		.cancel-btn {
			background: rgba(255, 255, 255, 0.1);
			color: #f5f5f7;
			border: 1px solid rgba(255, 255, 255, 0.2);
		}

		.cancel-btn:hover {
			background: rgba(255, 255, 255, 0.2);
		}
	}
</style>
