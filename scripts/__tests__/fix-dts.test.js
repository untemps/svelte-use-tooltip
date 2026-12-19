import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const script = join(import.meta.dirname, '..', 'fix-dts.js');

describe('fix-dts', () => {
	let dist;

	const write = (name, lines, eol = '\n') => {
		const file = join(dist, name);
		mkdirSync(dirname(file), { recursive: true });
		writeFileSync(file, lines.join(eol) + eol);
	};
	const read = (name) => readFileSync(join(dist, name), 'utf8');
	const run = (folder = dist) =>
		spawnSync(process.execPath, [script, folder], { encoding: 'utf8' });

	beforeEach(() => {
		dist = mkdtempSync(join(tmpdir(), 'fix-dts-'));
	});

	afterEach(() => {
		rmSync(dist, { recursive: true, force: true });
	});

	it('drops the stylesheet import of a declaration file and keeps the other lines', () => {
		write('useTooltip.d.ts', [
			"import type { Action } from 'svelte/action';",
			"import type { TooltipOptions } from './Tooltip.js';",
			"import './useTooltip.css';",
			'export type { TooltipOptions };'
		]);

		const { status, stdout } = run();

		expect(status).toBe(0);
		expect(stdout).toContain('1 declaration file(s) updated');
		expect(read('useTooltip.d.ts')).toBe(
			[
				"import type { Action } from 'svelte/action';",
				"import type { TooltipOptions } from './Tooltip.js';",
				'export type { TooltipOptions };',
				''
			].join('\n')
		);
	});

	it('drops stylesheet imports with double quotes, no semicolon and CRLF line endings', () => {
		write('nested/deep.d.ts', ['import "../a.css"', 'export {};'], '\r\n');

		expect(run().status).toBe(0);
		expect(read('nested/deep.d.ts')).toBe('export {};\r\n');
	});

	it('is idempotent', () => {
		write('useTooltip.d.ts', ["import './useTooltip.css';", 'export {};']);
		run();
		const first = read('useTooltip.d.ts');

		const { status, stdout } = run();

		expect(status).toBe(0);
		expect(stdout).toContain('0 declaration file(s) updated');
		expect(read('useTooltip.d.ts')).toBe(first);
	});

	it('leaves the JavaScript output untouched, stylesheet import included', () => {
		const lines = ["import Tooltip from './Tooltip.js';", "import './useTooltip.css';"];
		write('useTooltip.js', lines);

		expect(run().status).toBe(0);
		expect(read('useTooltip.js')).toBe(lines.join('\n') + '\n');
	});

	it('accepts package imports and relative specifiers that have an extension', () => {
		write('index.d.ts', [
			"import type { Action } from 'svelte/action';",
			"export { default as useTooltip } from './useTooltip.js';",
			'export type {',
			'\tTooltipOptions,',
			'\tTooltipPosition',
			"} from './Tooltip.js';",
			"export type Inline = import('./Tooltip.js').TooltipPosition;"
		]);

		expect(run().status).toBe(0);
	});

	it.each([
		["export { default as useTooltip } from './useTooltip';", './useTooltip'],
		["import type { TooltipOptions } from '../Tooltip';", '../Tooltip'],
		["export * from './Tooltip';", './Tooltip'],
		["export type Inline = import('./Tooltip').TooltipPosition;", './Tooltip']
	])('fails on a relative specifier without extension: %s', (line, specifier) => {
		write('index.d.ts', [line]);

		const { status, stderr } = run();

		expect(status).toBe(1);
		expect(stderr).toContain(`'${specifier}'`);
		expect(stderr).toContain('index.d.ts');
	});

	it('fails on a relative specifier without extension in the JavaScript output', () => {
		write('index.js', ["export { default as useTooltip } from './useTooltip';"]);

		const { status, stderr } = run();

		expect(status).toBe(1);
		expect(stderr).toContain("index.js: './useTooltip'");
	});

	it('fails when the folder does not exist', () => {
		const { status, stderr } = run(join(dist, 'missing'));

		expect(status).toBe(1);
		expect(stderr).toContain('fix-dts:');
	});
});
