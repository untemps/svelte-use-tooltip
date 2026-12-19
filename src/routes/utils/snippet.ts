type SnippetParts = {
	/** Statements added to the `<script>` block after the import, written without indentation. */
	script?: string;
	/** The markup of the example. */
	markup: string;
	/** The content of an optional `<style>` block, written without indentation. */
	style?: string;
};

const IMPORT = "import { useTooltip } from '@untemps/svelte-use-tooltip';";

const indent = (text: string) =>
	text
		.split('\n')
		.map((line) => (line ? `\t${line}` : line))
		.join('\n');

/**
 * Assemble a copy-pastable Svelte component for the "View source" panels. It lives in a `.ts` file
 * so that the demo components never contain literal `<script>` tags inside their strings, which
 * tooling that scans `.svelte` files with regular expressions (Vite's dependency scan) mistakes
 * for real code.
 */
export const svelteSource = ({ script, markup, style }: SnippetParts): string =>
	[
		'<script lang="ts">',
		indent([IMPORT, ...(script ? ['', script] : [])].join('\n')),
		'</script>',
		'',
		markup,
		...(style ? ['', '<style>', indent(style), '</style>'] : [])
	].join('\n');
