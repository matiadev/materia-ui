export type TokenKind =
	'plain' | 'comment' | 'string' | 'keyword' | 'tag' | 'attr' | 'number' | 'punct';

export interface Token {
	kind: TokenKind;
	text: string;
}

const KEYWORDS = new Set([
	'import',
	'from',
	'export',
	'default',
	'const',
	'let',
	'var',
	'function',
	'return',
	'if',
	'else',
	'true',
	'false',
	'null',
	'undefined',
	'new',
	'type',
	'interface',
	'npm',
	'pnpm',
	'yarn',
	'install'
]);

const TOKEN_RE =
	/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|<\/?[A-Z][A-Za-z0-9.]*|<\/?[a-z][a-z0-9-]*|\b[A-Za-z_][A-Za-z0-9_-]*(?==)|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[{}()[\].,:;<>/?=+-]+)/g;

export function tokenizeLine(line: string): Token[] {
	const tokens: Token[] = [];
	let last = 0;
	TOKEN_RE.lastIndex = 0;
	let match: RegExpExecArray | null;

	while ((match = TOKEN_RE.exec(line)) !== null) {
		if (match.index > last) {
			tokens.push({ kind: 'plain', text: line.slice(last, match.index) });
		}
		const text = match[0];
		let kind: TokenKind = 'plain';
		if (text.startsWith('//') || text.startsWith('/*')) {
			kind = 'comment';
		} else if (text.startsWith("'") || text.startsWith('"') || text.startsWith('`')) {
			kind = 'string';
		} else if (text.startsWith('<')) {
			const prefixLen = text.startsWith('</') ? 2 : 1;
			tokens.push({ kind: 'punct', text: text.slice(0, prefixLen) });
			tokens.push({ kind: 'tag', text: text.slice(prefixLen) });
			last = match.index + text.length;
			continue;
		} else if (KEYWORDS.has(text)) {
			kind = 'keyword';
		} else if (/^\d/.test(text)) {
			kind = 'number';
		} else if (/^[A-Za-z_]/.test(text) && line[match.index + text.length] === '=') {
			kind = 'attr';
		} else if (/^[{}()[\].,:;<>/?=+-]+$/.test(text)) {
			kind = 'punct';
		}

		tokens.push({ kind, text });
		last = match.index + text.length;
	}

	if (last < line.length) {
		tokens.push({ kind: 'plain', text: line.slice(last) });
	}

	return tokens;
}
