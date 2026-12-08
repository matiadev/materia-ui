<script lang="ts">
	import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot, Window } from '#lib';

	let code = $state('777');
	let status = $state('Enter 6-digit Shinra code');
</script>

<div style="display: grid; gap: 12px; place-items: center">
	<Window>
		<div style="display: grid; gap: 10px">
			<span class="mako-field-label">Reactor Override Code</span>
			<InputOTP
				maxLength={6}
				pattern="digits"
				value={code}
				onValueChange={(next: string) => {
					code = next;
					if (next.length < 6) status = `Entered: ${next || '-'}`;
				}}
				onComplete={(done: string) => (status = `Override accepted: ${done}`)}
				aria-label="Reactor Override Code"
			>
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
			</InputOTP>
		</div>
	</Window>
	<span class="mako-muted">{status}</span>
</div>
