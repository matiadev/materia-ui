import stylelint from 'stylelint';
import type { PostcssResult, Rule as StylelintRule } from 'stylelint';
import type { Root } from 'postcss';

const ruleName = 'sveltecraft/no-comments';

const messages = stylelint.utils.ruleMessages(ruleName, {
	rejected: 'Comments are not allowed in styles.'
});

const allowed = [
	/^\s*stylelint-(?:disable|enable)\b/,
	/^\s*prettier-ignore\b/,
	/^\s*(?:copyright|licen[cs]e)\b/i,
	/^!\s*(?:copyright|licen[cs]e)\b/i
];

const rule = (enabled: boolean) => (root: Root, result: PostcssResult) => {
	const valid = stylelint.utils.validateOptions(result, ruleName, {
		actual: enabled,
		possible: [true]
	});
	if (!valid) return;

	root.walkComments((comment) => {
		if (allowed.some((pattern) => pattern.test(comment.text))) return;

		stylelint.utils.report({
			result,
			ruleName,
			message: messages.rejected,
			node: comment
		});
	});
};

const plugin = Object.assign(rule, { ruleName, messages });

export default stylelint.createPlugin(ruleName, plugin as StylelintRule<boolean>);
