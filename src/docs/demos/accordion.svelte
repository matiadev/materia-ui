<script lang="ts">
	import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '#lib';
</script>

<Accordion defaultValue={['wep']} style="max-width: 460px">
	<AccordionItem value="wep">
		<AccordionTrigger>Weapons</AccordionTrigger>
		<AccordionContent>Buster Sword · Hardedge · Force Stealer</AccordionContent>
	</AccordionItem>
	<AccordionItem value="arm">
		<AccordionTrigger>Armor</AccordionTrigger>
		<AccordionContent>Bronze Bangle · Carbon Bangle · Crystal Bangle</AccordionContent>
	</AccordionItem>
	<AccordionItem value="acc">
		<AccordionTrigger>Accessories</AccordionTrigger>
		<AccordionContent>Power Wrist · Ribbon · Reflect Ring</AccordionContent>
	</AccordionItem>
</Accordion>
