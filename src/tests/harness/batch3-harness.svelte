<script lang="ts">
	import {
		Collapsible,
		CollapsibleContent,
		CollapsibleTrigger,
		Combobox,
		ComboboxContent,
		ComboboxInput,
		ComboboxItem,
		ComboboxLabel,
		ContextMenu,
		ContextMenuContent,
		ContextMenuItem,
		ContextMenuTrigger,
		Drawer,
		DrawerClose,
		DrawerContent,
		DrawerDescription,
		DrawerTitle,
		DrawerTrigger,
		HoverCard,
		HoverCardContent,
		HoverCardTrigger,
		InputOTP,
		InputOTPGroup,
		InputOTPSeparator,
		InputOTPSlot,
		Menubar,
		MenubarContent,
		MenubarItem,
		MenubarMenu,
		MenubarTrigger,
		Pagination,
		Skeleton,
		Spinner
	} from '#lib';

	type Props = {
		onPageChange?: (page: number) => void;
		onMenuAction?: (value: string) => void;
		onContextAction?: (value: string) => void;
		onComboboxChange?: (value: string | null) => void;
		onOtpComplete?: (value: string) => void;
		onOtpChange?: (value: string) => void;
		otpDefault?: string;
	};

	let {
		onPageChange,
		onMenuAction,
		onContextAction,
		onComboboxChange,
		onOtpComplete,
		onOtpChange,
		otpDefault = '77'
	}: Props = $props();
</script>

<Collapsible>
	<CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
	<CollapsibleContent>Buster Sword</CollapsibleContent>
</Collapsible>

<Combobox defaultValue="Fire" onValueChange={onComboboxChange}>
	<ComboboxLabel>Equip Materia</ComboboxLabel>
	<ComboboxInput placeholder="Search..." />
	<ComboboxContent>
		<ComboboxItem value="Fire">Fire</ComboboxItem>
		<ComboboxItem value="Ice">Ice</ComboboxItem>
		<ComboboxItem value="Lightning">Lightning</ComboboxItem>
	</ComboboxContent>
</Combobox>

<ContextMenu onAction={onContextAction}>
	<ContextMenuTrigger>Weapon Target</ContextMenuTrigger>
	<ContextMenuContent>
		<ContextMenuItem value="Equip">Equip</ContextMenuItem>
	</ContextMenuContent>
</ContextMenu>

<Drawer side="right">
	<DrawerTrigger>Open Drawer</DrawerTrigger>
	<DrawerContent>
		<DrawerTitle>Active Party</DrawerTitle>
		<DrawerDescription>Cloud LV 36</DrawerDescription>
		<DrawerClose>Close</DrawerClose>
	</DrawerContent>
</Drawer>

<HoverCard>
	<HoverCardTrigger href="#sword">Buster Link</HoverCardTrigger>
	<HoverCardContent>ATK +18</HoverCardContent>
</HoverCard>

<InputOTP
	maxLength={4}
	defaultValue={otpDefault}
	aria-label="Reactor Code"
	onComplete={onOtpComplete}
	onValueChange={onOtpChange}
>
	<InputOTPGroup>
		<InputOTPSlot index={0} />
		<InputOTPSlot index={1} />
	</InputOTPGroup>
	<InputOTPSeparator />
	<InputOTPGroup>
		<InputOTPSlot index={2} />
		<InputOTPSlot index={3} />
	</InputOTPGroup>
</InputOTP>

<Menubar aria-label="Main bar">
	<MenubarMenu onAction={onMenuAction}>
		<MenubarTrigger>Item</MenubarTrigger>
		<MenubarContent>
			<MenubarItem value="Use">Use</MenubarItem>
		</MenubarContent>
	</MenubarMenu>
</Menubar>

<Pagination pageCount={5} defaultPage={1} {onPageChange} />
<Skeleton width={80} height={20} data-testid="skel" />
<Spinner label="Loading save" />
