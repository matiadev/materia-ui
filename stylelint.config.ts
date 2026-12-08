import nestUnderRoot from './scripts/stylelint-nest-under-root.ts';
import noComments from './scripts/stylelint-no-comments.ts';

export default {
	plugins: [nestUnderRoot, noComments],
	overrides: [
		{
			files: ['**/*.svelte'],
			customSyntax: 'postcss-html'
		}
	],
	rules: {
		'sveltecraft/nest-under-root': true,
		'sveltecraft/no-comments': true
	}
};
