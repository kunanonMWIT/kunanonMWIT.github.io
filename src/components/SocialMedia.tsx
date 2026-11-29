import Card from "./Card";
import type { CardState } from "./Card";
import IconTwitter from "~icons/selfhst/twitter";
import IconX from "~icons/simple-icons/x";
import IconInstagram from "~icons/selfhst/instagram";
import IconGithub from "~icons/simple-icons/github";

const areaClass = "flex flex-col items-center justify-center gap-4";
const textClass =
	"relative text-xl after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:content-[''] after:transition-all after:duration-300 hover:after:w-full";

const socialStates: CardState[] = [
	{
		title: "Social Media",
		body: (
			<div class="grid grid-cols-3 min-h-56">
				<div class={areaClass}>
					<IconTwitter class="w-24 h-24" />
					<a
						href="https://x.com/drkunanon"
						target="_blank"
						rel="noopener noreferrer"
						class={textClass}
					>
						Twitter
					</a>
				</div>
				<div class={areaClass}>
					<IconInstagram class="w-24 h-24" />
					<a
						href="https://instagram.com/dr.kunanon"
						target="_blank"
						rel="noopener noreferrer"
						class={textClass}
					>
						Instagram
					</a>
				</div>
				<div class={areaClass}>
					<IconGithub class="w-24 h-24" />
					<a
						href="https://github.com/kunanonMWIT"
						target="_blank"
						rel="noopener noreferrer"
						class={textClass}
					>
						GitHub
					</a>
				</div>
			</div>
		),
	},
	{
		title: "Evil Social Media",
		body: (
			<div class="grid grid-cols-3 min-h-56">
				<div class={areaClass}>
					<IconX class="w-24 h-24" />
					<a
						href="https://x.com/drkunanon"
						target="_blank"
						rel="noopener noreferrer"
						class={textClass}
					>
						X
					</a>
				</div>
				<div class={areaClass}>
					<IconInstagram class="w-24 h-24" />
					<a
						href="https://instagram.com/dr.kunanon"
						target="_blank"
						rel="noopener noreferrer"
						class={textClass}
					>
						Instagram
					</a>
				</div>
				<div class={areaClass}>
					<IconGithub class="w-24 h-24" />
					<a
						href="https://github.com/kunanonMWIT"
						target="_blank"
						rel="noopener noreferrer"
						class={textClass}
					>
						GitHub
					</a>
				</div>
			</div>
		),
	},
];

export default function SocialMedia() {
	return <Card variant="orange" states={socialStates} />;
}
