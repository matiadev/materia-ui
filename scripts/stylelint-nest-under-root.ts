import stylelint from 'stylelint';
import type { PostcssResult, Rule as StylelintRule } from 'stylelint';
import type { Root, Rule as PostcssRule } from 'postcss';

const ruleName = 'sveltecraft/nest-under-root';

const messages = stylelint.utils.ruleMessages(ruleName, {
	rejected: (scope: string) => `Nest this selector under the component root ${scope}.`
});

const singleClass = /^\.[A-Za-z_][\w-]*$/;

function rootSelector(rules: PostcssRule[]): string | null {
	for (const rule of rules) {
		const selectors = rule.selectors ?? [];
		if (selectors.length === 1 && singleClass.test(selectors[0].trim())) {
			return selectors[0].trim();
		}
	}
	return null;
}

function repeatsRoot(selector: string, root: string): boolean {
	const value = selector.trim();
	if (value === root || !value.startsWith(root)) return false;
	return /[\s.:#[>+~]/.test(value.charAt(root.length));
}

const rule = (enabled: boolean) => (root: Root, result: PostcssResult) => {
	const valid = stylelint.utils.validateOptions(result, ruleName, {
		actual: enabled,
		possible: [true]
	});
	if (!valid) return;

	const top: PostcssRule[] = [];
	root.walkRules((node) => {
		if (node.parent?.type === 'root') top.push(node);
	});

	const scope = rootSelector(top);
	if (!scope) return;

	for (const node of top) {
		const selectors = node.selectors ?? [];
		if (selectors.length === 1 && selectors[0].trim() === scope) continue;

		for (const selector of selectors) {
			if (!repeatsRoot(selector, scope)) continue;

			stylelint.utils.report({
				result,
				ruleName,
				message: messages.rejected(scope),
				node,
				word: selector
			});
		}
	}
};

const plugin = Object.assign(rule, { ruleName, messages });

export default stylelint.createPlugin(ruleName, plugin as StylelintRule<boolean>);
