<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { asset, resolve } from '$app/paths';
	import {
		Badge,
		Breadcrumb,
		BreadcrumbItem,
		BreadcrumbLink,
		BreadcrumbList,
		BreadcrumbPage,
		BreadcrumbSeparator,
		Button,
		Command,
		CommandItem,
		Dialog,
		DialogContent,
		DialogDescription,
		DialogTitle,
		Drawer,
		DrawerClose,
		DrawerContent,
		DrawerTitle,
		Input,
		Select,
		SelectContent,
		SelectItem,
		SelectTrigger,
		SelectValue,
		Switch,
		Tab,
		Tabs,
		TabsList,
		TabsPanel,
		Toaster,
		Window,
		createToaster,
		useSound
	} from '#lib';
	import CodeBlock from './code-block.svelte';
	import WindowColorDialog from './window-color-dialog.svelte';
	import { DOCS, PACKAGE_NAME } from './registry.js';
	import {
		STORAGE_KEY,
		THEME_PRESETS,
		THEME_STORAGE_KEY,
		loadSavedCorners,
		rgbToHex
	} from './theme.js';
	import type { CornerColors } from './theme.js';

	interface Props {
		activeId: string;
	}

	let { activeId }: Props = $props();

	const GITHUB_URL = 'https://github.com/matiadev/materia-ui';
	const INSTALL_COMMAND = `npm install ${PACKAGE_NAME}`;

	const docsToaster = createToaster<string>();
	const sound = useSound();

	let bgm: HTMLAudioElement | null = null;
	let tab = $state<'preview' | 'code'>('preview');
	let theme = $state('classic');
	let corners = $state<CornerColors>(THEME_PRESETS[0].corners);
	let colorOpen = $state(false);
	let mobileMenuOpen = $state(false);
	let bgmEnabled = $state(false);
	let searchOpen = $state(false);
	let searchQuery = $state('');

	const activeIndex = $derived(
		Math.max(
			0,
			DOCS.findIndex((d) => d.id === activeId)
		)
	);
	const entry = $derived(DOCS[activeIndex] ?? DOCS[0]);
	const prevEntry = $derived(activeIndex > 0 ? DOCS[activeIndex - 1] : null);
	const nextEntry = $derived(activeIndex < DOCS.length - 1 ? DOCS[activeIndex + 1] : null);
	const filteredDocs = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return DOCS;
		return DOCS.filter(
			(item) => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
		);
	});

	onMount(() => {
		const saved = loadSavedCorners();
		theme = saved.themeId;
		corners = saved.corners;
	});

	$effect(() => {
		const root = document.documentElement;
		delete root.dataset.makoTheme;
		root.dataset.docsTheme = theme;
		root.style.setProperty('--mako-win-tl', rgbToHex(corners.tl));
		root.style.setProperty('--mako-win-tr', rgbToHex(corners.tr));
		root.style.setProperty('--mako-win-bl', rgbToHex(corners.bl));
		root.style.setProperty('--mako-win-br', rgbToHex(corners.br));
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(corners));
			window.localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {
			return;
		}
	});

	onDestroy(() => bgm?.pause());

	function getBgm() {
		if (!bgm) {
			bgm = new Audio(asset('bgm.mp3'));
			bgm.loop = true;
			bgm.preload = 'none';
		}
		return bgm;
	}

	function toggleBgm(next: boolean) {
		bgmEnabled = next;
		const audio = getBgm();
		if (next) {
			audio.volume = 0.24;
			audio.play().catch(() => (bgmEnabled = false));
		} else {
			audio.pause();
		}
	}

	function selectThemePreset(nextId: string) {
		if (nextId === 'custom') {
			colorOpen = true;
			return;
		}
		const preset = THEME_PRESETS.find((p) => p.id === nextId);
		if (preset) {
			theme = preset.id;
			corners = preset.corners;
		}
	}

	function selectEntry(id: string) {
		sound.play('confirm');
		tab = 'preview';
		void goto(resolve('/[[id]]', { id }), { replace: true, reset: false });
	}

	function openSearch() {
		searchQuery = '';
		searchOpen = true;
	}

	function copyText(text: string, label: string) {
		navigator.clipboard?.writeText(text).catch(() => {});
		docsToaster(label, { description: 'Copied to clipboard.' });
	}

	function onWindowKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			searchOpen = !searchOpen;
		}
	}
</script>

<svelte:window onkeydown={onWindowKeydown} />

{#snippet themeLabels()}
	{#each THEME_PRESETS as t (t.id)}
		<span class="docs-theme-label" data-theme={t.id}>{t.label}</span>
	{/each}
	<span class="docs-theme-label" data-theme="custom">Custom Corners...</span>
{/snippet}

{#snippet themeOptions()}
	{#each THEME_PRESETS as t (t.id)}
		<SelectItem value={t.id}>{t.label}</SelectItem>
	{/each}
	<SelectItem value="custom">Custom Corners...</SelectItem>
{/snippet}

{#snippet audioSwitches()}
	<div class="docs-audio-item">
		<span class="docs-audio-label">Music</span>
		<Switch
			aria-label="Music"
			offLabel="Off"
			onLabel="On"
			checked={bgmEnabled}
			onCheckedChange={toggleBgm}
		/>
	</div>
	<div class="docs-audio-item">
		<span class="docs-audio-label">SFX</span>
		<Switch
			aria-label="Sound effects"
			offLabel="Off"
			onLabel="On"
			checked={sound.enabled}
			onCheckedChange={sound.setEnabled}
		/>
	</div>
{/snippet}

<div class="docs-shell">
	<Window compact role="banner" class="docs-header">
		<div class="docs-brand">
			<Button
				class="docs-mobile-only docs-menu-btn"
				aria-label="Open navigation menu"
				onclick={() => (mobileMenuOpen = true)}
			>
				<svg
					viewBox="0 0 12 10"
					width="14"
					height="12"
					shape-rendering="crispEdges"
					aria-hidden="true"
					style="filter: drop-shadow(2px 2px 0 #000); flex-shrink: 0"
				>
					<rect x="0" y="0" width="12" height="2" fill="currentColor" />
					<rect x="0" y="4" width="12" height="2" fill="currentColor" />
					<rect x="0" y="8" width="12" height="2" fill="currentColor" />
				</svg>
				<span>Menu</span>
			</Button>
			<span class="docs-brand-name">materia-ui</span>
			<Badge variant="cyan" class="docs-desktop-only">{DOCS.length} components</Badge>
		</div>

		<div class="docs-mobile-only docs-mobile-actions">
			<Button class="docs-mobile-search-btn" aria-label="Search documentation" onclick={openSearch}>
				<svg
					viewBox="0 0 14 14"
					width="16"
					height="16"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
					style="filter: drop-shadow(2px 2px 0 #000); flex-shrink: 0"
				>
					<circle cx="6" cy="6" r="4" />
					<line x1="9.2" y1="9.2" x2="13" y2="13" />
				</svg>
			</Button>
			<button
				type="button"
				class="mako-window docs-color-swatch"
				aria-label="Customize 4 corner window colors"
				title="Customize 4-corner Window Color"
				onclick={() => (colorOpen = true)}
			></button>
		</div>

		<div class="docs-header-controls docs-desktop-only">
			<Button class="docs-search-btn" onclick={openSearch}>
				<span>Search docs...</span>
				<span class="docs-kbd-hint">⌘K</span>
			</Button>

			<div class="docs-theme-cluster">
				<Select
					value={theme}
					onValueChange={(next: string | null) => {
						if (next) selectThemePreset(next);
					}}
				>
					<SelectTrigger aria-label="Window color theme" class="docs-theme-select">
						<SelectValue>{@render themeLabels()}</SelectValue>
					</SelectTrigger>
					<SelectContent>
						{@render themeOptions()}
					</SelectContent>
				</Select>

				<button
					type="button"
					class="mako-window docs-color-swatch"
					aria-label="Customize 4 corner window colors"
					title="Customize 4-corner Window Color (FF7 Config)"
					onclick={() => (colorOpen = true)}
				></button>
			</div>

			<div class="docs-audio-group" role="group" aria-label="Audio controls">
				{@render audioSwitches()}
			</div>

			<a
				href={GITHUB_URL}
				target="_blank"
				rel="noreferrer"
				class="mako-button docs-github-link"
				aria-label="materia-ui on GitHub"
			>
				<svg
					viewBox="0 0 16 16"
					width="16"
					height="16"
					fill="currentColor"
					aria-hidden="true"
					style="filter: drop-shadow(2px 2px 0 #000); flex-shrink: 0"
				>
					<path
						d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
					/>
				</svg>
				<span>GitHub</span>
			</a>
		</div>
	</Window>

	<div class="docs-body">
		<Window role="complementary" class="docs-sidebar" aria-label="Component navigation">
			<div class="docs-nav-heading">Components</div>
			<nav class="docs-nav-list">
				{#each DOCS as item (item.id)}
					<button
						type="button"
						class="docs-nav-item"
						data-active={item.id === entry.id ? 'true' : undefined}
						onmouseenter={() => sound.play('cursor')}
						onclick={() => selectEntry(item.id)}
					>
						{item.name}
					</button>
				{/each}
			</nav>
		</Window>

		<main class="docs-main">
			<Window class="docs-intro-window">
				<Breadcrumb>
					<BreadcrumbList>
						<BreadcrumbItem>
							<BreadcrumbLink
								href={resolve('/[[id]]', { id: DOCS[0].id })}
								onclick={(e: MouseEvent) => {
									e.preventDefault();
									selectEntry(DOCS[0].id);
								}}
							>
								Docs
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbLink
								href={resolve('/[[id]]', { id: entry.id })}
								onclick={(e: MouseEvent) => {
									e.preventDefault();
									searchOpen = true;
								}}
							>
								Components
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>{entry.name}</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>

				<h1 class="docs-title">{entry.name}</h1>
				<p class="docs-desc">{entry.description}</p>
			</Window>

			<Tabs
				value={tab}
				onValueChange={(next: string | null) => {
					if (next === 'preview' || next === 'code') tab = next;
				}}
				class="docs-tabs-wrap"
			>
				<TabsList aria-label="Component view">
					<Tab value="preview">Preview</Tab>
					<Tab value="code">Code</Tab>
				</TabsList>

				<TabsPanel value="preview" class="docs-stage-panel">
					<div class="docs-stage">
						{#key entry.id}
							<entry.Preview />
						{/key}
					</div>
				</TabsPanel>

				<TabsPanel value="code" class="docs-code-panel">
					<CodeBlock
						code={entry.code}
						filename="{entry.id}.svelte"
						onCopy={() => copyText(entry.code, `${entry.name} code`)}
					/>
				</TabsPanel>
			</Tabs>

			<Window compact class="docs-install-window">
				<div class="docs-section-label">Installation</div>
				<CodeBlock
					code={INSTALL_COMMAND}
					filename="terminal"
					showLineNumbers={false}
					onCopy={() => copyText(INSTALL_COMMAND, 'Install command')}
				/>
			</Window>

			<div class="docs-pager">
				<div>
					{#if prevEntry}
						<Button onclick={() => selectEntry(prevEntry.id)}>‹ {prevEntry.name}</Button>
					{/if}
				</div>
				<div>
					{#if nextEntry}
						<Button onclick={() => selectEntry(nextEntry.id)}>{nextEntry.name} ›</Button>
					{/if}
				</div>
			</div>
		</main>
	</div>

	<Dialog bind:open={searchOpen}>
		<DialogContent style="width: min(480px, 92vw)">
			<DialogTitle>Search Documentation</DialogTitle>
			<DialogDescription class="mako-muted">Jump to any materia-ui component.</DialogDescription>
			<Input
				autofocus
				bind:value={searchQuery}
				placeholder="Type a component name..."
				aria-label="Search components"
			/>
			<div class="docs-search-results">
				{#if filteredDocs.length > 0}
					<Command
						aria-label="Search results"
						onValueChange={(val: string | null) => {
							if (val) {
								selectEntry(val);
								searchOpen = false;
							}
						}}
					>
						{#each filteredDocs as item (item.id)}
							<CommandItem value={item.id}>{item.name}</CommandItem>
						{/each}
					</Command>
				{:else}
					<div class="mako-muted" style="padding: 8px 0">No matching components.</div>
				{/if}
			</div>
		</DialogContent>
	</Dialog>

	<Drawer side="left" bind:open={mobileMenuOpen}>
		<DrawerContent frameless class="docs-mobile-drawer">
			<Window compact class="docs-mobile-drawer-head">
				<div class="docs-mobile-drawer-top">
					<DrawerTitle>materia-ui</DrawerTitle>
					<DrawerClose>Close</DrawerClose>
				</div>

				<div class="docs-mobile-drawer-settings">
					<div class="docs-mobile-setting-row">
						<span class="docs-audio-label">Theme</span>
						<Select
							value={theme}
							onValueChange={(next: string | null) => {
								if (next) {
									if (next === 'custom') mobileMenuOpen = false;
									selectThemePreset(next);
								}
							}}
						>
							<SelectTrigger aria-label="Window color theme" class="docs-mobile-theme-select">
								<SelectValue>{@render themeLabels()}</SelectValue>
							</SelectTrigger>
							<SelectContent>
								{@render themeOptions()}
							</SelectContent>
						</Select>
					</div>

					<div class="docs-mobile-audio-row">
						{@render audioSwitches()}
					</div>

					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noreferrer"
						class="mako-button docs-mobile-github"
					>
						GitHub Repo
					</a>
				</div>
			</Window>

			<Window class="docs-mobile-drawer-body">
				<div class="docs-nav-heading">Components</div>
				<nav class="docs-nav-list">
					{#each DOCS as item (item.id)}
						<button
							type="button"
							class="docs-nav-item"
							data-active={item.id === entry.id ? 'true' : undefined}
							onclick={() => {
								selectEntry(item.id);
								mobileMenuOpen = false;
							}}
						>
							{item.name}
						</button>
					{/each}
				</nav>
			</Window>
		</DrawerContent>
	</Drawer>

	<WindowColorDialog
		bind:open={colorOpen}
		{corners}
		onChangeCorners={(next: CornerColors) => {
			theme = 'custom';
			corners = next;
		}}
		onReset={() => {
			theme = 'classic';
			corners = THEME_PRESETS[0].corners;
		}}
		onCopyCss={(css: string) => copyText(css, 'Window Color CSS')}
	/>

	<Toaster toaster={docsToaster} />
</div>
