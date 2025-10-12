<script lang="ts">
	import { onMount } from 'svelte';

	// Terminal state
	let terminalHistory = $state<string[]>([]);
	let currentInput = $state('');
	let currentDirectory = $state('~');
	let commandHistory = $state<string[]>([]);
	let historyIndex = $state(-1);
	let terminalElement: HTMLElement;
	let inputElement: HTMLInputElement;

	// System info
	const userName = 'esra';
	const computerName = 'esras-MacBook-Pro';
	const prompt = $derived(`${userName}@${computerName} ${currentDirectory} % `);

	// File system structure
	const fileSystem = {
		'~': {
			type: 'directory',
			contents: ['Desktop', 'Documents', 'Downloads', 'Applications', 'Pictures', 'Music', 'Movies', 'Library']
		},
		'/Desktop': {
			type: 'directory',
			contents: ['about.txt', 'Esra-KELLECI.pdf', 'Projects', 'Experience', 'macbook-folder.png']
		},
		'/Desktop/Projects': {
			type: 'directory',
			contents: ['calculator.md']
		},
		'/Desktop/Experience': {
			type: 'directory',
			contents: ['akatis.md']
		},
		'/Documents': {
			type: 'directory',
			contents: ['cv.pdf', 'projects', 'notes.txt']
		},
		'/Downloads': {
			type: 'directory',
			contents: ['setup-files', 'images', 'archives']
		},
		'/Applications': {
			type: 'directory',
			contents: ['Calculator.app', 'Calendar.app', 'Finder.app', 'Terminal.app', 'Wallpapers.app']
		}
	};

	function getCurrentDirectoryContents(): string[] {
		const dirInfo = fileSystem[currentDirectory];
		return dirInfo ? dirInfo.contents : ['Directory not found'];
	}

	function directoryExists(path: string): boolean {
		return path in fileSystem;
	}



	// Available commands
	const commands = {
		help: () => [
			'Available commands:',
			'  help       - Show this help message',
			'  ls         - List directory contents',
			'  pwd        - Print working directory',
			'  cd         - Change directory',
			'  clear      - Clear terminal',
			'  whoami     - Display current user',
			'  date       - Show current date and time',
			'  uname      - System information',
			'  echo       - Display text',
			'  cat        - Display file contents',
			'  open       - Open file/directory in Finder',
			'  portfolio  - Open portfolio website',
			'  github     - Open GitHub profile',
			'  linkedin   - Open LinkedIn profile',
		],
		ls: () => {
			const contents = getCurrentDirectoryContents();
			const formatted = [];
			
			// Format contents in columns like real ls
			for (let i = 0; i < contents.length; i += 4) {
				const row = contents.slice(i, i + 4);
				formatted.push(row.join('    ').padEnd(60));
			}
			
			return formatted.length > 0 ? formatted : ['Empty directory'];
		},
		pwd: () => [`/Users/${userName}${currentDirectory === '~' ? '' : currentDirectory}`],
		whoami: () => [userName],
		date: () => [new Date().toString()],
		uname: () => ['Darwin esras-MacBook-Pro 23.0.0 Darwin Kernel Version 23.0.0'],
		clear: () => {
			terminalHistory = [];
			return [];
		},
		portfolio: () => {
			window.open('https://esrakelleci.vercel.app', '_blank');
			return ['Opening portfolio website...'];
		},
		github: () => {
			window.open('https://github.com/esrakllci', '_blank');
			return ['Opening GitHub profile...'];
		},
		linkedin: () => {
			window.open('https://www.linkedin.com/in/esra-kellecii/', '_blank');
			return ['Opening LinkedIn profile...'];
		},
	};

	function parseCommand(input: string): { command: string; args: string[] } {
		const parts = input.trim().split(/\s+/);
		const command = parts[0] || '';
		const args = parts.slice(1);
		return { command, args };
	}

	function executeCommand(input: string): string[] {
		const { command, args } = parseCommand(input);

		if (!command) return [];

		// Handle cd command
		if (command === 'cd') {
			const target = args[0] || '~';
			let newPath: string;
			
			if (target === '~' || target === '/Users/' + userName) {
				newPath = '~';
			} else if (target === '..') {
				if (currentDirectory === '~') {
					return ['cd: already at home directory'];
				}
				const parts = currentDirectory.split('/').filter(p => p);
				parts.pop();
				newPath = parts.length === 0 ? '~' : '/' + parts.join('/');
			} else if (target.startsWith('/')) {
				newPath = target;
			} else {
				// Relative path
				if (currentDirectory === '~') {
					newPath = `/${target}`;
				} else {
					newPath = `${currentDirectory}/${target}`;
				}
			}
			
			// Check if directory exists
			if (directoryExists(newPath)) {
				currentDirectory = newPath;
				return [];
			} else {
				return [`cd: no such file or directory: ${target}`];
			}
		}

		// Handle echo command
		if (command === 'echo') {
			return [args.join(' ')];
		}

		// Handle open command
		if (command === 'open') {
			const target = args[0] || '.';
			const pathToOpen = target === '.' ? currentDirectory : target;
			
			// Import apps state dynamically to avoid circular dependency
			import('🍎/state/apps.svelte.ts').then(({ apps }) => {
				apps.open.finder = true;
				apps.active = 'finder';
			});
			
			return [`Opening "${pathToOpen}" in Finder...`];
		}

		// Handle cat command
		if (command === 'cat') {
			const filename = args[0];
			if (!filename) {
				return ['cat: missing file operand'];
			}
			
			// Check if file exists in current directory
			const currentContents = getCurrentDirectoryContents();
			if (!currentContents.includes(filename)) {
				return [`cat: ${filename}: No such file or directory`];
			}
			
			// Return file contents based on filename
			if (filename === 'about.txt') {
				return [
					'Esra Kelleci - Full Stack Developer',
					'',
					'Passionate about creating modern web applications',
					'with clean code and excellent user experience.',
					'',
					'Technologies: React, Vue, Svelte, Node.js, TypeScript',
					'GitHub: https://github.com/esrakllci',
					'LinkedIn: https://www.linkedin.com/in/esra-kellecii/',
				];
			} else if (filename.endsWith('.md')) {
				return [
					`# ${filename.replace('.md', '').replace('-', ' ').toUpperCase()}`,
					'',
					'This is a markdown file containing project information.',
					'Use "open ." to view in Finder for more details.',
				];
			} else if (filename.endsWith('.pdf')) {
				return [
					`PDF Document: ${filename}`,
					`This is a PDF file. Use "open ${filename}" to view it.`,
				];
			} else {
				return [
					`File: ${filename}`,
					'This file contains binary or text data.',
					'Use appropriate applications to view its contents.',
				];
			}
		}

		// Handle other commands
		if (command in commands) {
			return (commands as any)[command]();
		}

		return [`zsh: command not found: ${command}`];
	}

	function handleSubmit() {
		if (!currentInput.trim()) return;

		// Add command to history
		terminalHistory = [...terminalHistory, prompt + currentInput];
		commandHistory = [...commandHistory, currentInput];
		historyIndex = -1;

		// Execute command
		const output = executeCommand(currentInput);
		if (output.length > 0) {
			terminalHistory = [...terminalHistory, ...output];
		}

		currentInput = '';
		
		// Scroll to bottom
		setTimeout(() => {
			if (terminalElement) {
				terminalElement.scrollTop = terminalElement.scrollHeight;
			}
		}, 0);
	}

	function handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'ArrowUp') {
			event.preventDefault();
			if (commandHistory.length > 0) {
				if (historyIndex === -1) {
					historyIndex = commandHistory.length - 1;
				} else if (historyIndex > 0) {
					historyIndex--;
				}
				currentInput = commandHistory[historyIndex] || '';
			}
		} else if (event.key === 'ArrowDown') {
			event.preventDefault();
			if (historyIndex !== -1) {
				if (historyIndex < commandHistory.length - 1) {
					historyIndex++;
					currentInput = commandHistory[historyIndex] || '';
				} else {
					historyIndex = -1;
					currentInput = '';
				}
			}
		} else if (event.key === 'Tab') {
			event.preventDefault();
			// Auto-complete functionality could be added here
		}
	}

	onMount(() => {
		// Real macOS terminal login message format
		const loginDate = new Date().toLocaleDateString('en-US', { 
			weekday: 'short', 
			month: 'short', 
			day: '2-digit' 
		});
		const loginTime = new Date().toLocaleTimeString('en-US', { 
			hour12: false,
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});
		
		terminalHistory = [
			`Last login: ${loginDate} ${loginTime} on ttys001`,
		];

		// Focus input
		setTimeout(() => {
			if (inputElement) {
				inputElement.focus();
			}
		}, 100);
	});
</script>

<section class="container">
	<header class="app-window-drag-handle titlebar">
		<span class="terminal-title">esra — -zsh — 80×24</span>
	</header>
	
	<div 
		bind:this={terminalElement} 
		class="terminal-content"
		onclick={() => inputElement?.focus()}
		onkeydown={(e) => e.key === 'Enter' && inputElement?.focus()}
		role="textbox"
		tabindex="-1"
	>
		<!-- Terminal history -->
		{#each terminalHistory as line}
			<div class="terminal-line">{line}</div>
		{/each}

		<!-- Current input line -->
		<div class="terminal-input-line">
			<span class="terminal-prompt">{prompt}</span>
			<input
				bind:this={inputElement}
				bind:value={currentInput}
				onkeydown={handleKeyDown}
				onkeypress={(e) => e.key === 'Enter' && handleSubmit()}
				class="terminal-input"
				spellcheck="false"
				autocomplete="off"
			/>
		</div>
	</div>
</section>

<style>
	.container {
		height: 100%;
		width: 100%;
		display: flex;
		flex-direction: column;
		background: hsla(var(--system-color-light-hsl), 0.3);
		border-radius: 8px;
		overflow: hidden;
		backdrop-filter: blur(15px);
		font-family: 'SF Mono', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace;
	}

	/* Terminal specific elements should not be affected by global transitions */
	.container * {
		transition: none !important;
	}

	/* Override global cursor for terminal */
	.container,
	.container * {
		cursor: text !important;
	}

	/* But allow transition for specific UI elements */
	.container .terminal-content::-webkit-scrollbar-thumb {
		transition: background-color 0.2s ease !important;
	}

	header {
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

	.terminal-title {
		color: hsla(var(--system-color-dark-hsl), 0.8);
		font-size: 0.875rem;
		font-weight: 500;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
		text-align: center;
		flex: 1;
	}

	.terminal-content {
		flex: 1;
		padding: 1rem;
		overflow-y: auto;
		/* Layered background: standard base + dark terminal overlay */
		background: 
			linear-gradient(hsla(240, 3%, 8%, 0.95), hsla(240, 3%, 8%, 0.95)),
			hsla(var(--system-color-light-hsl), 0.1);
		color: hsl(240, 24%, 95%); /* Always light text for terminal */
		font-size: 0.875rem;
		line-height: 1.4;
		cursor: text !important; /* Terminal'de text cursor */
		border-radius: 0 0 8px 8px;
	}

	.terminal-line {
		margin-bottom: 0.25rem;
		white-space: pre-wrap;
		word-break: break-all;
	}

	.terminal-input-line {
		display: flex;
		align-items: center;
		margin-bottom: 0.25rem;
	}

	.terminal-prompt {
		color: hsla(var(--system-color-primary-hsl), 1);
		white-space: nowrap;
		margin-right: 0.25rem;
	}

	.terminal-input {
		flex: 1;
		background: transparent !important;
		border: none !important;
		color: hsl(240, 24%, 95%) !important; /* Always light text for terminal */
		font-family: inherit;
		font-size: inherit;
		outline: none !important; /* Mavi border'ı tamamen kaldır */
		box-shadow: none !important; /* Focus shadow'u da kaldır */
		caret-color: hsl(240, 24%, 95%) !important; /* Always light caret for terminal */
		padding: 0;
		margin: 0;
		transition: none !important; /* Global transition'ları devre dışı bırak */
	}

	.terminal-input:focus {
		outline: none !important;
		box-shadow: none !important;
		border: none !important;
	}

	.terminal-input::selection {
		background-color: hsla(var(--system-color-primary-hsl), 0.3);
	}

	/* Scrollbar styling - more specific to override global styles */
	.container .terminal-content::-webkit-scrollbar {
		width: 8px !important;
		z-index: 2;
	}

	.container .terminal-content::-webkit-scrollbar-track {
		background: hsl(240, 3%, 12%) !important; /* Always dark track for terminal */
		border-radius: 4px !important;
	}

	.container .terminal-content::-webkit-scrollbar-thumb {
		background: hsl(240, 24%, 35%) !important; /* Always visible thumb for terminal */
		border-radius: 4px !important;
		transition: background-color 0.2s ease !important;
	}

	.container .terminal-content::-webkit-scrollbar-thumb:hover {
		background: hsl(240, 24%, 45%) !important; /* Lighter on hover */
	}

	.container .terminal-content::-webkit-scrollbar-thumb:active {
		background: hsl(240, 24%, 55%) !important; /* Lightest when active */
	}
</style>
