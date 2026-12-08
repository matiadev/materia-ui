# @sveltecraft/materia-ui

![materia-ui banner](./static/banner.png)

A Svelte 5 port of [materia-ui](https://github.com/bruceblay/materia-ui), a UI component library that recreates the 1997 PlayStation _Final Fantasy VII_ menus. It has 45 components, accessible keyboard interactions from [`@ui-sdk/svelte`](https://ui-sdk.dev), six window color themes, and bundled menu sound effects.

## Install

```sh
npm install @sveltecraft/materia-ui
```

## Usage

```svelte
<script>
	import '@sveltecraft/materia-ui/styles.css';
	import { SoundProvider, Window, Button } from '@sveltecraft/materia-ui';
</script>

<SoundProvider defaultEnabled>
	<Window>
		<Button>New Game</Button>
	</Window>
</SoundProvider>
```

## Development

```sh
pnpm install
pnpm dev
pnpm check
pnpm lint
pnpm build
```

The published package lives in `src/lib`. The documentation site lives in `src/routes` and `src/docs`.

## Credits

This project is a port of [materia-ui](https://github.com/bruceblay/materia-ui) by Bruce Blay, released under the MIT License. The styles, fonts, sprites, sound effects, and documentation content come from that project.

- Reactor7 font by Caveras, licensed under [CC BY-NC-SA 3.0](http://creativecommons.org/licenses/by-nc-sa/3.0/). See `src/lib/styles/fonts/Reactor7-LICENSE.txt`.
- Other bundled fonts are distributed under the SIL Open Font License. See `src/lib/styles/fonts/OFL.txt`.
- Component behavior is provided by [`@ui-sdk/svelte`](https://github.com/vercel-labs/ui), licensed under Apache-2.0.

## Disclaimer

Unofficial fan-made library. _Final Fantasy VII_ is a trademark of Square Enix Holdings Co., Ltd.

## License

MIT, see [LICENSE](./LICENSE).
