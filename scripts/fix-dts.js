// Post-build step of `yarn package`, run after `svelte-package`.
//
// `useTooltip.ts` imports its default stylesheet, and the declaration emit of TypeScript keeps that
// side-effect import in `dist/useTooltip.d.ts`. It only matters to the JavaScript output, and
// TypeScript 6 and later reports it (TS2882) to every consumer with `skipLibCheck: false` that
// declares no `*.css` module. This script drops it from the declaration files.
//
// It also fails the build when a relative specifier of the output has no file extension:
// `svelte-package` copies the specifiers of `src/lib` as is, and consumers on
// `moduleResolution: node16` or `nodenext` cannot resolve such a specifier (TS2835, or every
// exported type silently `any`).
//
// Usage: node scripts/fix-dts.js [dist]
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

// `import './useTooltip.css';`
const STYLESHEET_IMPORT = /^import\s+(['"])[^'"]+\.css\1;?\r?\n?/gm;
// `from './x'`, `import './x'` and `import('./x')`
const RELATIVE_SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])(\.{1,2}\/[^'"]+)\1/g;

const walk = (dir) =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
		entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]
	);

try {
	const dist = resolve(process.argv[2] ?? 'dist');
	const files = walk(dist).filter((file) => /\.(d\.ts|js)$/.test(file));
	const extensionless = [];
	let updated = 0;

	for (const file of files) {
		const source = readFileSync(file, 'utf8');
		const output = file.endsWith('.d.ts') ? source.replace(STYLESHEET_IMPORT, '') : source;
		if (output !== source) {
			writeFileSync(file, output);
			updated++;
		}
		for (const [, , specifier] of output.matchAll(RELATIVE_SPECIFIER)) {
			if (!/\.\w+$/.test(specifier)) {
				extensionless.push(`${relative(process.cwd(), file)}: '${specifier}'`);
			}
		}
	}

	if (extensionless.length > 0) {
		throw new Error(`relative specifier without file extension:\n  ${extensionless.join('\n  ')}`);
	}
	console.log(
		`fix-dts: ${updated} declaration file(s) updated in ${relative(process.cwd(), dist) || '.'}`
	);
} catch (error) {
	console.error(`fix-dts: ${error.message}`);
	process.exitCode = 1;
}
