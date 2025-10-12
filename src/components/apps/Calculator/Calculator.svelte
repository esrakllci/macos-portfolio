<script lang="ts">
	import { onMount } from 'svelte';
	import Plus from '~icons/ic/outline-plus';
	import Equal from '~icons/ic/round-equals';
	import Minus from '~icons/ic/round-minus';
	import PlusMinus from '~icons/majesticons/plus-minus-2';
	import Division from '~icons/ph/divide-bold';
	import Multiply from '~icons/uil/multiply';

	// Calculator state
	let display = $state('0');
	let previousValue = $state(0);
	let currentOperation = $state<string | null>(null);
	let waitingForOperand = $state(false);
	let shouldResetDisplay = $state(false);

	// Calculator operations
	const operations = {
		'+': (a: number, b: number) => a + b,
		'-': (a: number, b: number) => a - b,
		'×': (a: number, b: number) => a * b,
		'÷': (a: number, b: number) => b !== 0 ? a / b : NaN,
		'%': (a: number, b: number) => a % b,
	};

	function formatNumber(value: number): string {
		// Handle very large or very small numbers
		if (Math.abs(value) > 999999999 || (Math.abs(value) < 0.0001 && value !== 0)) {
			return value.toExponential(6);
		}
		
		// Remove trailing zeros and unnecessary decimal point
		let formatted = value.toString();
		if (formatted.includes('.')) {
			formatted = formatted.replace(/\.?0+$/, '');
		}
		
		// Limit to display width
		return formatted.length > 12 ? formatted.slice(0, 12) : formatted;
	}

	function inputNumber(num: string) {
		if (waitingForOperand || shouldResetDisplay) {
			display = num;
			waitingForOperand = false;
			shouldResetDisplay = false;
		} else {
			display = display === '0' ? num : display + num;
		}
	}

	function inputDecimal() {
		if (waitingForOperand || shouldResetDisplay) {
			display = '0.';
			waitingForOperand = false;
			shouldResetDisplay = false;
		} else if (display.indexOf('.') === -1) {
			display = display + '.';
		}
	}

	function clear() {
		display = '0';
		previousValue = 0;
		currentOperation = null;
		waitingForOperand = false;
		shouldResetDisplay = false;
	}

	function toggleSign() {
		if (display !== '0') {
			if (display.startsWith('-')) {
				display = display.slice(1);
			} else {
				display = '-' + display;
			}
		}
	}

	function percentage() {
		const value = parseFloat(display);
		if (!isNaN(value)) {
			display = formatNumber(value / 100);
		}
	}

	function performOperation(nextOperation: string) {
		const inputValue = parseFloat(display);

		if (isNaN(inputValue)) {
			return;
		}

		if (currentOperation && waitingForOperand) {
			currentOperation = nextOperation;
			return;
		}

		if (previousValue === 0) {
			previousValue = inputValue;
		} else if (currentOperation) {
			const result = operations[currentOperation as keyof typeof operations](previousValue, inputValue);
			
			if (isNaN(result)) {
				display = 'Error';
				shouldResetDisplay = true;
				return;
			}

			display = formatNumber(result);
			previousValue = result;
		}

		waitingForOperand = true;
		currentOperation = nextOperation;
	}

	function calculate() {
		const inputValue = parseFloat(display);

		if (isNaN(inputValue) || !currentOperation) {
			return;
		}

		const result = operations[currentOperation as keyof typeof operations](previousValue, inputValue);
		
		if (isNaN(result)) {
			display = 'Error';
			shouldResetDisplay = true;
			return;
		}

		display = formatNumber(result);
		previousValue = 0;
		currentOperation = null;
		waitingForOperand = true;
		shouldResetDisplay = false;
	}

	// Keyboard support
	function handleKeydown(event: KeyboardEvent) {
		const { key } = event;
		
		if (key >= '0' && key <= '9') {
			event.preventDefault();
			inputNumber(key);
		} else if (key === '.') {
			event.preventDefault();
			inputDecimal();
		} else if (key === '+') {
			event.preventDefault();
			performOperation('+');
		} else if (key === '-') {
			event.preventDefault();
			performOperation('-');
		} else if (key === '*') {
			event.preventDefault();
			performOperation('×');
		} else if (key === '/') {
			event.preventDefault();
			performOperation('÷');
		} else if (key === '%') {
			event.preventDefault();
			percentage();
		} else if (key === 'Enter' || key === '=') {
			event.preventDefault();
			calculate();
		} else if (key === 'Escape' || key === 'c' || key === 'C') {
			event.preventDefault();
			clear();
		} else if (key === 'Backspace') {
			event.preventDefault();
			if (display.length > 1 && display !== 'Error') {
				display = display.slice(0, -1);
			} else {
				display = '0';
			}
		}
	}

	onMount(() => {
		window.addEventListener('keydown', handleKeydown);
		return () => {
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

<section class="container">
	<header class="app-window-drag-handle"></header>

	<section class="show-area" class:error={display === 'Error'}>{display}</section>

	<section class="buttons-container">
		<button class="top-row-button" onclick={clear}>AC</button>
		<button class="top-row-button" onclick={toggleSign}>
			<PlusMinus />
		</button>
		<button class="top-row-button" onclick={percentage}>%</button>
		<button 
			class="operation-button" 
			class:active={currentOperation === '÷'}
			onclick={() => performOperation('÷')}
		>
			<Division />
		</button>
		<button class="number-button" onclick={() => inputNumber('7')}>7</button>
		<button class="number-button" onclick={() => inputNumber('8')}>8</button>
		<button class="number-button" onclick={() => inputNumber('9')}>9</button>
		<button 
			class="operation-button" 
			class:active={currentOperation === '×'}
			onclick={() => performOperation('×')}
		>
			<Multiply />
		</button>
		<button class="number-button" onclick={() => inputNumber('4')}>4</button>
		<button class="number-button" onclick={() => inputNumber('5')}>5</button>
		<button class="number-button" onclick={() => inputNumber('6')}>6</button>
		<button 
			class="operation-button" 
			class:active={currentOperation === '-'}
			onclick={() => performOperation('-')}
		>
			<Minus />
		</button>
		<button class="number-button" onclick={() => inputNumber('1')}>1</button>
		<button class="number-button" onclick={() => inputNumber('2')}>2</button>
		<button class="number-button" onclick={() => inputNumber('3')}>3</button>
		<button 
			class="operation-button" 
			class:active={currentOperation === '+'}
			onclick={() => performOperation('+')}
		>
			<Plus />
		</button>
		<button 
			class="number-button curved-bottom-left-button" 
			style:grid-column="1 / span 2"
			onclick={() => inputNumber('0')}
		>
			0
		</button>
		<button class="number-button" onclick={inputDecimal}>.</button>
		<button class="operation-button curved-bottom-right-button" onclick={calculate}>
			<Equal />
		</button>
	</section>
</section>

<style>
	header {
		padding: 1rem;
	}

	.container {
		height: 100%;
		width: 100%;

		background-color: hsla(240, 5%, 12%, 0.7);
		backdrop-filter: blur(15px);

		border-radius: inherit;

		display: grid;
		grid-template-rows: auto auto 1fr;

		font-family: var(--system-font-family) !important;
	}

	.buttons-container {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-template-rows: repeat(5, 1fr);
		gap: 1px;

		margin: 1.5px;

		& > button {
			font-size: 1.414rem;
			font-weight: 400 !important;
			color: white;
			fill: white;
			border: none;
			cursor: pointer;
			transition: all 0.1s ease;
			user-select: none;
			
			&:hover {
				opacity: 0.8;
				transform: scale(0.98);
			}
			
			&:active {
				transform: scale(0.95);
				opacity: 0.9;
			}
		}

		:global(svg) {
			font-size: 1.2rem;
		}
	}

	.top-row-button {
		background-color: hsla(240, 5%, 12%, 0.2);
	}

	.number-button {
		background-color: hsla(240, 5%, 80%, 0.25);
	}

	.operation-button {
		background-color: hsl(37deg 98% 51%);
		
		&.active {
			background-color: white;
			color: hsl(37deg 98% 51%);
			fill: hsl(37deg 98% 51%);
		}
		
		&:hover {
			background-color: hsl(37deg 98% 61%);
		}
		
		&.active:hover {
			background-color: #f0f0f0;
		}
	}

	.curved-bottom-left-button {
		border-radius: 0 0 0 0.7rem;
	}

	.curved-bottom-right-button {
		border-radius: 0 0 0.7rem 0;
	}

	.show-area {
		font-size: 3rem;
		color: white;
		text-align: end;
		font-weight: 200;

		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;

		padding: 0.5rem 1rem;
		
		display: flex;
		align-items: center;
		justify-content: flex-end;
		
		min-height: 4rem;
		
		transition: all 0.1s ease;
	}

	.show-area.error {
		color: #ff6b6b;
		font-size: 2rem;
	}

	:global(.tl-container.calculator) {
		top: 0.7rem;
		left: 0.7rem;
	}
</style>
