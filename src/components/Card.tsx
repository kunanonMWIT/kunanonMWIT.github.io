import { createSignal, Show } from "solid-js";
import type { JSX } from "solid-js";
export interface CardState {
	title: string;
	body: JSX.Element;
}

interface Props {
	variant: "orange" | "blue";
	states: CardState[];
}

const flip = (deg: number) => `rotateY(${deg}deg)`;

export default function Card(props: Props) {
	const variantClass = () =>
		props.variant === "orange"
			? "bg-background-1 text-black"
			: "bg-background-2 text-general";

	const [index, setIndex] = createSignal(0);
	const [angle, setAngle] = createSignal(0);
	const [instant, setInstant] = createSignal(false);
	const [flipping, setFlipping] = createSignal(false);

	const faceClass = () =>
		`rounded-none w-[48rem] p-8 shadow-2xl transition-transform duration-150 ease-out will-change-transform ${variantClass()}`;

	const onFlipEnd = (e: Event) => {
		if (e.target !== e.currentTarget) return;
		setInstant(true);
		setIndex((i) => (i + 1) % props.states.length);
		setAngle(0);
		requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)));
		setFlipping(false);
	};

	const onClick = () => {
		if (props.states.length < 2 || flipping()) return;
		setFlipping(true);
		setAngle(180);
	};

	const tilt = (e: MouseEvent) => {
		const card = e.currentTarget as HTMLElement;
		const rect = card.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width - 0.5;
		const y = (e.clientY - rect.top) / rect.height - 0.5;
		card.style.transform = `perspective(600px) rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 12).toFixed(2)}deg)`;
	};

	const untilt = (e: MouseEvent) => {
		(e.currentTarget as HTMLElement).style.transform =
			"perspective(600px) rotateX(0deg) rotateY(0deg)";
	};

	const face = (state: CardState) => (
		<div
			data-tilt
			class={faceClass()}
			onMouseMove={tilt}
			onMouseLeave={untilt}
		>
			<h2 class="text-6xl font-bold font-title text-inherit">{state.title}</h2>
			<hr class="-mx-8 my-4 border-0 border-t border-current/40" />
			<div class="text-inherit text-2xl font-body">{state.body}</div>
		</div>
	);

	return (
		<button
			type="button"
			class="flip"
			style={{ cursor: "pointer", background: "none", border: "none", padding: "0", width: "fit-content" }}
			disabled={props.states.length < 2}
			onClick={onClick}
		>
			<div
				classList={{ "flip-inner": true, "no-transition": instant() }}
				style={{ transform: angle() ? flip(angle()) : undefined }}
				onTransitionEnd={onFlipEnd}
			>
				<div class="flip-front">{face(props.states[index()])}</div>
				<Show when={props.states.length >= 2}>
					<div class="flip-back">{face(props.states[(index() + 1) % props.states.length])}</div>
				</Show>
			</div>
		</button>
	);
}
