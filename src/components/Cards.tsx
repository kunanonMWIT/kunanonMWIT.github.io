import Card from "../components/Card";
import ExpertiseGrid from "../components/ExpertiseGrid";
import type { CardState } from "../components/Card";

const selfStates: CardState[] = [
	{
		title: "Self",
		body: (
			<p>My name is Kunanon, and my interests are mathematics and computer science.</p>
		),
	},
	{
		title: "Evil Self",
		body: (
			<p>My name is Kunanon, and my interests are mathematics and computer science.</p>
		),
	},
];

const expertiseStates: CardState[] = [
	{ title: "My Tools", body: <ExpertiseGrid /> },
	{ title: "My Evil Tools", body: <ExpertiseGrid /> },
];

export default function Cards() {
	return (
		<>
			<Card variant="orange" states={selfStates} />
			<Card variant="blue" states={expertiseStates} />
		</>
	);
}
