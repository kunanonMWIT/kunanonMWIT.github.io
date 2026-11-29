import { For } from "solid-js";
import type { Component } from "solid-js";
import IconPython from "~icons/logos/python";
import IconAnaconda from "~icons/devicon/anaconda";
import IconScikitLearn from "~icons/thesvg-color/scikit-learn";
import IconJupyter from "~icons/devicon/jupyter-wordmark";
import IconJavascript from "~icons/logos/javascript";
import IconTypescript from "~icons/devicon/typescript";
import IconBun from "~icons/logos/bun";
import IconAstro from "~icons/devicon/astro";
import IconRust from "~icons/logos/rust";
import IconTauri from "~icons/logos/tauri";
import IconRatatui from "~icons/simple-icons/ratatui";
import IconTokio from "~icons/simple-icons/tokio";
import IconHaskell from "~icons/logos/haskell";
import IconLean from "~icons/vscode-icons/file-type-lean";
import IconLatex from "~icons/devicon/latex";
import IconTypst from "~icons/devicon/typst";
import IconAgda from "~icons/vscode-icons/file-type-agda";
import IconDafny from "~icons/file-icons/dafny";
import IconNeovim from "~icons/devicon/neovim";
import IconVSCodium from "~icons/devicon/vscodium";
import IconHelix from "~icons/devicon/helix";
import IconGhostty from "~icons/selfhst/ghostty";
import IconStarship from "~icons/devicon/starship";
import IconZsh from "~icons/logos/zsh";

interface Tool {
	name: string;
	icon: Component;
}

interface Section {
	heading: string;
	tools: Tool[];
}

const sections: Section[] = [
	{
		heading: "Python",
		tools: [
			{ name: "Python", icon: IconPython },
			{ name: "Anaconda", icon: IconAnaconda },
			{ name: "scikit-learn", icon: IconScikitLearn },
			{ name: "Jupyter", icon: IconJupyter },
		],
	},
	{
		heading: "TypeScript",
		tools: [
			{ name: "JavaScript", icon: IconJavascript },
			{ name: "TypeScript", icon: IconTypescript },
			{ name: "Bun", icon: IconBun },
			{ name: "Astro", icon: IconAstro },
		],
	},
	{
		heading: "Rust",
		tools: [
			{ name: "Rust", icon: IconRust },
			{ name: "Tokio", icon: IconTokio },
			{ name: "ratatui", icon: IconRatatui },
			{ name: "Tauri", icon: IconTauri },
		],
	},
	{
		heading: "Formal Verification",
		tools: [
			{ name: "Lean", icon: IconLean },
			{ name: "Agda", icon: IconAgda },
			{ name: "Dafny", icon: IconDafny },
		],
	},
	{
		heading: "Typesetting",
		tools: [
			{ name: "LaTeX", icon: IconLatex },
			{ name: "Typst", icon: IconTypst },
		],
	},
	{
		heading: "Miscellaneous",
		tools: [{ name: "Haskell", icon: IconHaskell }],
	},
	{
		heading: "Code Editor",
		tools: [
			{ name: "Neovim", icon: IconNeovim },
			{ name: "VSCodium", icon: IconVSCodium },
			{ name: "Helix", icon: IconHelix },
		],
	},
	{
		heading: "Terminals",
		tools: [
			{ name: "Ghostty", icon: IconGhostty },
			{ name: "Starship", icon: IconStarship },
			{ name: "zsh", icon: IconZsh },
		],
	},
];

export default function ExpertiseGrid() {
	return (
		<div class="flex flex-col gap-6">
			<For each={sections}>
				{(section) => (
					<section>
						<h3 class="text-5xl font-bold font-body">{section.heading}</h3>
						<div class="grid mt-4" style={{ "grid-template-columns": `repeat(${section.tools.length}, minmax(0, 1fr))` }}>
							<For each={section.tools}>
								{(tool) => (
									<div class="flex flex-col items-center justify-center gap-2">
										<tool.icon class="w-20 h-20" />
										<span class="text-xl font-body">{tool.name}</span>
									</div>
								)}
							</For>
						</div>
					</section>
				)}
			</For>
		</div>
	);
}
