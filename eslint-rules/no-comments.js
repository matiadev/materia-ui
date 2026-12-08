const ALLOWED = [
	/^\/\/\/\s*<reference\b/,
	/^\/\/\s*@ts-(?:expect-error|ignore|check|nocheck)\b/,
	/^(?:\/\/|\/\*)\s*eslint-(?:disable|enable)\b/,
	/^<!--\s*svelte-ignore\b/,
	/^(?:\/\/|\/\*)\s*@vite-ignore\b/,
	/^(?:\/\/|\/\*)\s*[@#]__PURE__\b/,
	/^(?:\/\/|\/\*!?|<!--)\s*(?:copyright|licen[cs]e)\b/i
];

export default {
	meta: {
		type: 'problem',
		docs: {
			description: 'Disallow comments except required directives.'
		},
		schema: [],
		messages: {
			comment: 'Comments are not allowed. Put the explanation in the change or the reply.'
		}
	},
	create(context) {
		const source = context.sourceCode;
		const seen = new Set();

		function report(node) {
			const start = node.range?.[0];
			const end = node.range?.[1];
			if (start === undefined || end === undefined) return;

			const key = `${start}:${end}`;
			if (seen.has(key)) return;
			seen.add(key);

			const text = source.text.slice(start, end);
			if (ALLOWED.some((pattern) => pattern.test(text))) return;

			context.report({ loc: node.loc, messageId: 'comment' });
		}

		return {
			'Program:exit'() {
				for (const comment of source.getAllComments()) report(comment);
			},
			SvelteHTMLComment(node) {
				report(node);
			}
		};
	}
};
