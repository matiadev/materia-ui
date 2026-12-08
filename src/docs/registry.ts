import type { Component } from 'svelte';
import Accordion from './demos/accordion.svelte';
import Alert from './demos/alert.svelte';
import AlertDialog from './demos/alert-dialog.svelte';
import Avatar from './demos/avatar.svelte';
import Badge from './demos/badge.svelte';
import Breadcrumb from './demos/breadcrumb.svelte';
import Button from './demos/button.svelte';
import ButtonGroup from './demos/button-group.svelte';
import Calendar from './demos/calendar.svelte';
import Card from './demos/card.svelte';
import Chart from './demos/chart.svelte';
import Checkbox from './demos/checkbox.svelte';
import Collapsible from './demos/collapsible.svelte';
import Combobox from './demos/combobox.svelte';
import Command from './demos/command.svelte';
import ContextMenu from './demos/context-menu.svelte';
import DataTable from './demos/data-table.svelte';
import DatePicker from './demos/date-picker.svelte';
import Dialog from './demos/dialog.svelte';
import Drawer from './demos/drawer.svelte';
import DropdownMenu from './demos/dropdown-menu.svelte';
import Field from './demos/field.svelte';
import HoverCard from './demos/hover-card.svelte';
import Input from './demos/input.svelte';
import InputGroup from './demos/input-group.svelte';
import InputOTP from './demos/input-otp.svelte';
import Menubar from './demos/menubar.svelte';
import NavigationMenu from './demos/navigation-menu.svelte';
import Pagination from './demos/pagination.svelte';
import Popover from './demos/popover.svelte';
import Progress from './demos/progress.svelte';
import RadioGroup from './demos/radio-group.svelte';
import Resizable from './demos/resizable.svelte';
import Select from './demos/select.svelte';
import Separator from './demos/separator.svelte';
import Skeleton from './demos/skeleton.svelte';
import Slider from './demos/slider.svelte';
import Spinner from './demos/spinner.svelte';
import Switch from './demos/switch.svelte';
import Table from './demos/table.svelte';
import Tabs from './demos/tabs.svelte';
import Textarea from './demos/textarea.svelte';
import Toast from './demos/toast.svelte';
import Toggle from './demos/toggle.svelte';
import Tooltip from './demos/tooltip.svelte';

export interface DocEntry {
	id: string;
	name: string;
	description: string;
	code: string;
	Preview: Component;
}

export const PACKAGE_NAME = '@sveltecraft/materia-ui';

const ENTRIES: DocEntry[] = [
	{
		id: 'alert',
		name: 'Alert',
		description:
			'Field notification banner with default, warning (yellow), and destructive (red) variants.',
		Preview: Alert,
		code: `<script>
  import { Alert, AlertTitle, AlertDescription } from '${PACKAGE_NAME}'
</script>

<Alert>
  <AlertTitle>Item Acquired</AlertTitle>
  <AlertDescription>Received "Sniper CR" !</AlertDescription>
</Alert>`
	},
	{
		id: 'alert-dialog',
		name: 'Alert Dialog',
		description:
			'Modal confirmation dialog powered by @ui-sdk/svelte/alert-dialog with focus trapping and Yes/No hand-cursor actions.',
		Preview: AlertDialog,
		code: `<script>
  import {
    AlertDialog, AlertDialogTrigger, AlertDialogContent,
    AlertDialogTitle, AlertDialogDescription,
    AlertDialogAction, AlertDialogCancel,
  } from '${PACKAGE_NAME}'
</script>

<AlertDialog>
  <AlertDialogTrigger>Overwrite FILE 01</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Overwrite save file?</AlertDialogTitle>
    <AlertDialogDescription>FILE 01 will be replaced.</AlertDialogDescription>
    <AlertDialogAction>Yes</AlertDialogAction>
    <AlertDialogCancel>No</AlertDialogCancel>
  </AlertDialogContent>
</AlertDialog>`
	},
	{
		id: 'badge',
		name: 'Badge',
		description:
			'Compact bevelled status plaque inspired by FF7 corner screen titles and FILE labels.',
		Preview: Badge,
		code: `<script>
  import { Badge } from '${PACKAGE_NAME}'
</script>

<Badge>Status</Badge>
<Badge variant="cyan">FILE 01</Badge>
<Badge variant="yellow">LIMIT READY</Badge>
<Badge variant="destructive">KO</Badge>`
	},
	{
		id: 'button',
		name: 'Button',
		description:
			'Framed bevel button and ghost command action with the pixel-extracted FF7 gloved cursor on hover and focus.',
		Preview: Button,
		code: `<script>
  import { Button } from '${PACKAGE_NAME}'
</script>

<Button>Confirm</Button>
<Button variant="ghost">Ghost Action</Button>
<Button variant="destructive">Escape</Button>
<Button disabled>Save</Button>`
	},
	{
		id: 'card',
		name: 'Card',
		description:
			'Composable full-bleed cylindrical bevel window with Header, Title, Description, Content, and Footer.',
		Preview: Card,
		code: `<script>
  import { Card, CardHeader, CardTitle, CardContent, CardFooter, Separator } from '${PACKAGE_NAME}'
</script>

<Card>
  <CardHeader>
    <CardTitle>General Store</CardTitle>
  </CardHeader>
  <Separator />
  <CardContent>Potion · 50G</CardContent>
  <CardFooter>Buy / Sell</CardFooter>
</Card>`
	},
	{
		id: 'checkbox',
		name: 'Checkbox',
		description:
			'Accessible @ui-sdk/svelte/checkbox rendered as a pixel-extracted empty Materia socket that slots in a glowing orb when checked.',
		Preview: Checkbox,
		code: `<script>
  import { Checkbox } from '${PACKAGE_NAME}'
</script>

<Checkbox defaultChecked>Link All Materia</Checkbox>`
	},
	{
		id: 'command',
		name: 'Command',
		description:
			'Keyboard-first command menu powered by @ui-sdk/svelte/listbox with overlapping gloved hand cursor.',
		Preview: Command,
		code: `<script>
  import { Window, Command, CommandItem } from '${PACKAGE_NAME}'
</script>

<Window compact>
  <Command aria-label="Main Menu" onValueChange={console.log}>
    <CommandItem value="item">Item</CommandItem>
    <CommandItem value="magic">Magic</CommandItem>
    <CommandItem value="save" disabled>Save</CommandItem>
  </Command>
</Window>`
	},
	{
		id: 'dialog',
		name: 'Dialog',
		description:
			'Modal dialog (@ui-sdk/svelte/dialog) plus inline typewriter DialogBox for RPG field speech.',
		Preview: Dialog,
		code: `<script>
  import { DialogBox } from '${PACKAGE_NAME}'
</script>

<DialogBox
  speaker="Innkeeper"
  text="...Welcome. It's 100 gil a night......"
  typewriter
/>`
	},
	{
		id: 'input',
		name: 'Input',
		description:
			'Mirrors FF7 Name Entry: transparent field directly on the window gradient with segmented periwinkle underline dashes.',
		Preview: Input,
		code: `<script>
  import { Input, Label } from '${PACKAGE_NAME}'

  let name = $state('Cloud')
</script>

<Label for="hero-name">Please enter a name.</Label>
<Input id="hero-name" bind:value={name} />`
	},
	{
		id: 'progress',
		name: 'Progress',
		description:
			'FF7 HP/MP glowing underlines and 3px metallic-cased EXP, Limit, and ATB progress bars (@ui-sdk/svelte/progress).',
		Preview: Progress,
		code: `<script>
  import { Progress, Gauge } from '${PACKAGE_NAME}'
</script>

<Gauge variant="hp" label="HP" value={2345} max={2345} />
<Progress variant="exp" label="next level" value={68} />
<Progress variant="limit" label="Limit" value={68} />`
	},
	{
		id: 'radio-group',
		name: 'Radio Group',
		description:
			'Vertical or horizontal choice list (@ui-sdk/svelte/radio) with the gloved hand cursor marking the selected choice.',
		Preview: RadioGroup,
		code: `<script>
  import { RadioGroup, RadioGroupItem } from '${PACKAGE_NAME}'
</script>

<RadioGroup orientation="horizontal" defaultValue="recommended">
  <RadioGroupItem value="active">Active</RadioGroupItem>
  <RadioGroupItem value="recommended">Recommended</RadioGroupItem>
  <RadioGroupItem value="wait">Wait</RadioGroupItem>
</RadioGroup>`
	},
	{
		id: 'select',
		name: 'Select',
		description:
			'Floating overlapping popup menu modeled on FF7 Item Arrange, powered by @ui-sdk/svelte/select.',
		Preview: Select,
		code: `<script>
  import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '${PACKAGE_NAME}'
</script>

<Select defaultValue="field">
  <SelectTrigger aria-label="Arrange">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="field">Field</SelectItem>
    <SelectItem value="battle">Battle</SelectItem>
    <SelectItem value="type">Type</SelectItem>
  </SelectContent>
</Select>`
	},
	{
		id: 'separator',
		name: 'Separator',
		description: 'Horizontal or vertical metallic silver bevel divider (@ui-sdk/svelte/separator).',
		Preview: Separator,
		code: `<script>
  import { Separator } from '${PACKAGE_NAME}'
</script>

<Separator />
<Separator orientation="vertical" />`
	},
	{
		id: 'slider',
		name: 'Slider',
		description:
			'Config-accurate translucent slate rail with pixel-extracted flush metallic block thumb (@ui-sdk/svelte/slider).',
		Preview: Slider,
		code: `<script>
  import { Slider } from '${PACKAGE_NAME}'
</script>

<Slider
  aria-label="Battle speed"
  minLabel="Fast"
  maxLabel="Slow"
  defaultValue={52}
/>`
	},
	{
		id: 'switch',
		name: 'Switch',
		description:
			'Config-style binary toggle (Mono / Stereo, Initial / Memory) powered by @ui-sdk/svelte/switch.',
		Preview: Switch,
		code: `<script>
  import { Switch } from '${PACKAGE_NAME}'
</script>

<Switch
  aria-label="Sound"
  offLabel="Mono"
  onLabel="Stereo"
  defaultChecked
/>`
	},
	{
		id: 'tabs',
		name: 'Tabs',
		description:
			'Tabbed header bar and panel (@ui-sdk/svelte/tabs) modeled on FF7 Item / Use / Key Items.',
		Preview: Tabs,
		code: `<script>
  import { Tabs, TabsList, Tab, TabsPanel } from '${PACKAGE_NAME}'
</script>

<Tabs defaultValue="use">
  <TabsList aria-label="Item tabs">
    <Tab value="use">Use</Tab>
    <Tab value="key">Key Items</Tab>
  </TabsList>
  <TabsPanel value="use">Hi-Potion : 52</TabsPanel>
  <TabsPanel value="key">Lunar Harp</TabsPanel>
</Tabs>`
	},
	{
		id: 'accordion',
		name: 'Accordion',
		description: 'Stacked collapsible bevel panels powered by @ui-sdk/svelte/accordion.',
		Preview: Accordion,
		code: `<script>
  import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '${PACKAGE_NAME}'
</script>

<Accordion defaultValue={['wep']}>
  <AccordionItem value="wep">
    <AccordionTrigger>Weapons</AccordionTrigger>
    <AccordionContent>Buster Sword · Hardedge</AccordionContent>
  </AccordionItem>
</Accordion>`
	},
	{
		id: 'avatar',
		name: 'Avatar',
		description:
			'Framed portrait box with crisp pixelated rendering and fallback initials (@ui-sdk/svelte/avatar).',
		Preview: Avatar,
		code: `<script>
  import { Avatar, AvatarImage, AvatarFallback } from '${PACKAGE_NAME}'
</script>

<Avatar>
  <AvatarImage src="/portraits/cloud.png" alt="Cloud" />
  <AvatarFallback>CL</AvatarFallback>
</Avatar>`
	},
	{
		id: 'breadcrumb',
		name: 'Breadcrumb',
		description: 'Inline navigation trail with cyan chevron separators.',
		Preview: Breadcrumb,
		code: `<script>
  import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '${PACKAGE_NAME}'
</script>

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="#">Menu</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Weapon</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`
	},
	{
		id: 'dropdown-menu',
		name: 'Dropdown Menu',
		description: 'Floating overlapping FF7 action menu powered by @ui-sdk/svelte/menu.',
		Preview: DropdownMenu,
		code: `<script>
  import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '${PACKAGE_NAME}'
</script>

<DropdownMenu onAction={console.log}>
  <DropdownMenuTrigger>Arrange</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem value="Field">Field</DropdownMenuItem>
    <DropdownMenuItem value="Battle">Battle</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`
	},
	{
		id: 'popover',
		name: 'Popover',
		description: 'Anchored overlapping bevel window powered by @ui-sdk/svelte/popover.',
		Preview: Popover,
		code: `<script>
  import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose } from '${PACKAGE_NAME}'
</script>

<Popover>
  <PopoverTrigger>Inspect Item</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Phoenix Down</PopoverTitle>
    <PopoverDescription>Restores life.</PopoverDescription>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>`
	},
	{
		id: 'table',
		name: 'Table',
		description:
			'Inventory and stat table with cyan headers, Reactor7 labels, and tabular bitmap numeric columns.',
		Preview: Table,
		code: `<script>
  import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '${PACKAGE_NAME}'
</script>

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Item</TableHead>
      <TableHead numeric>Qty</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Hi-Potion</TableCell>
      <TableCell numeric>52</TableCell>
    </TableRow>
  </TableBody>
</Table>`
	},
	{
		id: 'textarea',
		name: 'Textarea',
		description:
			'Multi-line text input with Name Entry ruled periwinkle lines (@ui-sdk/svelte/textarea).',
		Preview: Textarea,
		code: `<script>
  import { Textarea, Label } from '${PACKAGE_NAME}'
</script>

<Label for="note">Field Note</Label>
<Textarea id="note" placeholder="Write a message..." />`
	},
	{
		id: 'toast',
		name: 'Toast',
		description: 'Timed floating field notification banner powered by @ui-sdk/svelte/toast.',
		Preview: Toast,
		code: `<script>
  import { Toaster, createToaster, Button } from '${PACKAGE_NAME}'

  const toaster = createToaster()
</script>

<Button onclick={() => toaster('Received "Sniper CR" !')}>Show Toast</Button>
<Toaster {toaster} />`
	},
	{
		id: 'toggle',
		name: 'Toggle',
		description:
			'Selectable inline toggle and ToggleGroup with gloved cursor indicator (@ui-sdk/svelte/toggle).',
		Preview: Toggle,
		code: `<script>
  import { Toggle, ToggleGroup } from '${PACKAGE_NAME}'
</script>

<ToggleGroup multiple defaultValue={['restore']}>
  <Toggle value="restore">restore</Toggle>
  <Toggle value="attack">attack</Toggle>
</ToggleGroup>`
	},
	{
		id: 'tooltip',
		name: 'Tooltip',
		description: 'Compact floating hint window on hover and focus (@ui-sdk/svelte/tooltip).',
		Preview: Tooltip,
		code: `<script>
  import { Tooltip, TooltipTrigger, TooltipContent, Button } from '${PACKAGE_NAME}'
</script>

<Tooltip>
  <TooltipTrigger>
    {#snippet render({ props })}
      <Button {...props}>Cure3</Button>
    {/snippet}
  </TooltipTrigger>
  <TooltipContent>Restores HP to all allies</TooltipContent>
</Tooltip>`
	},
	{
		id: 'collapsible',
		name: 'Collapsible',
		description:
			'Single expandable/collapsible section (@ui-sdk/svelte/collapsible) with FF7 pixel triangle caret and sliding panel.',
		Preview: Collapsible,
		code: `<script>
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
  } from '${PACKAGE_NAME}'
</script>

<Collapsible defaultOpen>
  <CollapsibleTrigger>Equipment Details</CollapsibleTrigger>
  <CollapsibleContent>
    Weapon · Buster Sword (ATK +18)
  </CollapsibleContent>
</Collapsible>`
	},
	{
		id: 'combobox',
		name: 'Combobox',
		description:
			'Searchable autocomplete picker (@ui-sdk/svelte/combobox) pairing the Name Entry input with a floating FF7 command popup.',
		Preview: Combobox,
		code: `<script>
  import {
    Combobox,
    ComboboxLabel,
    ComboboxInput,
    ComboboxContent,
    ComboboxItem,
  } from '${PACKAGE_NAME}'
</script>

<Combobox defaultValue="Fire">
  <ComboboxLabel>Equip Materia</ComboboxLabel>
  <ComboboxInput placeholder="Search Materia..." />
  <ComboboxContent>
    <ComboboxItem value="Fire">Fire</ComboboxItem>
    <ComboboxItem value="Ice">Ice</ComboboxItem>
    <ComboboxItem value="Bolt">Bolt</ComboboxItem>
  </ComboboxContent>
</Combobox>`
	},
	{
		id: 'context-menu',
		name: 'Context Menu',
		description:
			'Right-click command popup (@ui-sdk/svelte/menu) with straddling pixel hand cursor and keyboard navigation.',
		Preview: ContextMenu,
		code: `<script>
  import {
    ContextMenu,
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
  } from '${PACKAGE_NAME}'
</script>

<ContextMenu onAction={console.log}>
  <ContextMenuTrigger>Right-click me</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem value="Equip">Equip</ContextMenuItem>
    <ContextMenuItem value="Arrange">Arrange</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="Remove">Remove</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`
	},
	{
		id: 'drawer',
		name: 'Drawer',
		description:
			'Edge-anchored slide-over FF7 bevel window (@ui-sdk/svelte/drawer) supporting right, left, top, and bottom sides.',
		Preview: Drawer,
		code: `<script>
  import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
    DrawerClose,
  } from '${PACKAGE_NAME}'
</script>

<Drawer side="right">
  <DrawerTrigger>Party Status</DrawerTrigger>
  <DrawerContent>
    <DrawerTitle>Active Party</DrawerTitle>
    <DrawerDescription>Cloud · LV 36 · HP 1756/1756</DrawerDescription>
    <DrawerClose>Close</DrawerClose>
  </DrawerContent>
</Drawer>`
	},
	{
		id: 'hover-card',
		name: 'Hover Card',
		description:
			'Preview popup (@ui-sdk/svelte/hover-card) that opens an overlapping FF7 inspection window on link hover or focus.',
		Preview: HoverCard,
		code: `<script>
  import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
  } from '${PACKAGE_NAME}'
</script>

<HoverCard>
  <HoverCardTrigger href="#buster-sword">Buster Sword</HoverCardTrigger>
  <HoverCardContent>
    Attack +18 · Materia Slots: 2 Linked
  </HoverCardContent>
</HoverCard>`
	},
	{
		id: 'input-otp',
		name: 'Input OTP',
		description:
			'Segmented verification code input (@ui-sdk/svelte/otp-input) styled after FF7 Name Entry periwinkle character dashes.',
		Preview: InputOTP,
		code: `<script>
  import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
    InputOTPSeparator,
  } from '${PACKAGE_NAME}'
</script>

<InputOTP maxLength={6} pattern="digits" aria-label="Code">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`
	},
	{
		id: 'menubar',
		name: 'Menubar',
		description:
			'Horizontal top command bar (@ui-sdk/svelte/menubar) with keyboard-linked dropdown menus and FF7 hand selection.',
		Preview: Menubar,
		code: `<script>
  import {
    Menubar,
    MenubarMenu,
    MenubarTrigger,
    MenubarContent,
    MenubarItem,
    MenubarSeparator,
  } from '${PACKAGE_NAME}'
</script>

<Menubar>
  <MenubarMenu onAction={console.log}>
    <MenubarTrigger>Item</MenubarTrigger>
    <MenubarContent>
      <MenubarItem value="Use">Use</MenubarItem>
      <MenubarSeparator />
      <MenubarItem value="Key Items">Key Items</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`
	},
	{
		id: 'pagination',
		name: 'Pagination',
		description:
			'Page navigator (@ui-sdk/svelte/pagination) with pixel-crisp Prev/Next arrows, ellipsis collapsing, and active cyan highlight.',
		Preview: Pagination,
		code: `<script>
  import { Pagination } from '${PACKAGE_NAME}'
</script>

<Pagination pageCount={10} defaultPage={1} onPageChange={console.log} />`
	},
	{
		id: 'skeleton',
		name: 'Skeleton',
		description:
			'Recessed blue-trough loading placeholder with subtle Mako shimmer for pending portraits, stats, and list rows.',
		Preview: Skeleton,
		code: `<script>
  import { Skeleton, Window } from '${PACKAGE_NAME}'
</script>

<Window>
  <Skeleton width={94} height={104} />
  <Skeleton width="60%" height={22} />
</Window>`
	},
	{
		id: 'spinner',
		name: 'Spinner',
		description:
			'Stepped 3-orb Materia loading indicator with accessible status role for pending actions and save operations.',
		Preview: Spinner,
		code: `<script>
  import { Spinner } from '${PACKAGE_NAME}'
</script>

<Spinner label="Loading save data" />`
	},
	{
		id: 'button-group',
		name: 'Button Group',
		description:
			'Joined horizontal or vertical FF7 bevel button group with shared metallic borders.',
		Preview: ButtonGroup,
		code: `<script>
  import { Button, ButtonGroup } from '${PACKAGE_NAME}'
</script>

<ButtonGroup>
  <Button>Attack</Button>
  <Button>Magic</Button>
  <Button>Item</Button>
</ButtonGroup>`
	},
	{
		id: 'calendar',
		name: 'Calendar',
		description:
			'FF7 month grid calendar with pixel-crisp month navigation, Silkscreen weekday headers, cyan today underline, and SFX.',
		Preview: Calendar,
		code: `<script>
  import { Calendar } from '${PACKAGE_NAME}'

  let date = $state(new Date())
</script>

<Calendar selected={date} onSelect={(next) => (date = next)} />`
	},
	{
		id: 'chart',
		name: 'Chart',
		description:
			'Vertical bar chart reusing FF7 metallic-bevel gauges (HP, MP, EXP, pulsing Limit, ATB) with tabular value readouts.',
		Preview: Chart,
		code: `<script>
  import { Chart } from '${PACKAGE_NAME}'
</script>

<Chart
  title="Cloud · Battle Gauges"
  data={[
    { label: 'HP', value: 84, variant: 'hp', valueText: '2345' },
    { label: 'MP', value: 68, variant: 'mp', valueText: '559' },
    { label: 'LIMIT', value: 100, variant: 'limit', valueText: 'MAX' },
  ]}
/>`
	},
	{
		id: 'data-table',
		name: 'Data Table',
		description:
			'Sortable, searchable, paginated FF7 data table composing Window, Input, Table, and Pagination.',
		Preview: DataTable,
		code: `<script>
  import { DataTable } from '${PACKAGE_NAME}'
</script>

<DataTable
  columns={[
    { key: 'name', header: 'Item', sortable: true },
    { key: 'price', header: 'Gil', sortable: true, align: 'right' },
  ]}
  data={rows}
  filterKey="name"
  pageSize={4}
/>`
	},
	{
		id: 'date-picker',
		name: 'Date Picker',
		description:
			'Popover date picker pairing an FF7 trigger button with the Calendar grid and sound effects.',
		Preview: DatePicker,
		code: `<script>
  import { DatePicker } from '${PACKAGE_NAME}'

  let date = $state(new Date())
</script>

<DatePicker value={date} onValueChange={(next) => (date = next)} />`
	},
	{
		id: 'field',
		name: 'Field',
		description:
			'Accessible form field wrapper combining FieldLabel, control, FieldDescription, and FF7 red FieldError alerts.',
		Preview: Field,
		code: `<script>
  import { Field, FieldLabel, FieldDescription, FieldError, Input } from '${PACKAGE_NAME}'
</script>

<Field>
  <FieldLabel for="name">Character Name</FieldLabel>
  <Input id="name" defaultValue="Cloud" />
  <FieldDescription>Displayed in battle menus.</FieldDescription>
</Field>`
	},
	{
		id: 'input-group',
		name: 'Input Group',
		description:
			'Name Entry underline input paired with prefix/suffix text addons and action buttons.',
		Preview: InputGroup,
		code: `<script>
  import { InputGroup, InputGroupAddon, Input, Button } from '${PACKAGE_NAME}'
</script>

<InputGroup>
  <InputGroupAddon>GIL</InputGroupAddon>
  <Input defaultValue="1500" />
  <Button size="sm">Max</Button>
</InputGroup>`
	},
	{
		id: 'navigation-menu',
		name: 'Navigation Menu',
		description:
			'Top FF7 command navigation bar with rich dropdown panels, straddling pixel hand cursors, and Escape dismiss.',
		Preview: NavigationMenu,
		code: `<script>
  import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
  } from '${PACKAGE_NAME}'
</script>

<NavigationMenu>
  <NavigationMenuItem value="party">
    <NavigationMenuTrigger>Party</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="#status">Status</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
</NavigationMenu>`
	},
	{
		id: 'resizable',
		name: 'Resizable',
		description:
			'Flush two-pane FF7 window layout with a draggable 10px double-ridge metallic seam and keyboard arrow resizing.',
		Preview: Resizable,
		code: `<script>
  import { ResizablePanelGroup } from '${PACKAGE_NAME}'
</script>

<ResizablePanelGroup defaultSplit={42}>
  {#snippet first()}
    <div>Left pane</div>
  {/snippet}
  {#snippet second()}
    <div>Right pane</div>
  {/snippet}
</ResizablePanelGroup>`
	}
];

export const DOCS: DocEntry[] = [...ENTRIES].sort((a, b) => a.name.localeCompare(b.name));
