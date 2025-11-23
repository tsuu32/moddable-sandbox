import type { PocoPrototype } from "commodetto/Poco";
import {
	createArmsOutlines,
	createBodyOutline,
	createBroomOutlines,
	createButtonsOutline,
	createEyesOutline,
	createHatOutline,
	createLeafOutline,
	createMikanOutline,
	createMouthOutline,
	createMufflerOutline,
	createNoseOutline,
	createNoteOutlines,
	createSnowOutline,
	createSweatOutline,
	type MouthShape,
} from "./scsnowman-normal.js";
import { createBlack } from "./color.js";
import type { Outline } from "commodetto/outline";

function renderOutline(
	poco: PocoPrototype,
	outline: Outline,
	color: number,
	position: { x: number; y: number } | undefined,
) {
	const x = position ? position.x : 0;
	const y = position ? position.y : 0;
	poco.blendOutline(color, 255, outline, x, y);
}

type BodyOption = { isWhite: boolean; color?: number };
type ColorOption = { enabled: boolean; color?: number };
type MouthOption = { enabled: boolean; shape?: MouthShape };
type SnowmanStyle = {
	body?: BodyOption;
	eyes?: ColorOption;
	mouth?: MouthOption;
	nose?: ColorOption;
	sweat?: ColorOption;
	arms?: ColorOption;
	hat?: ColorOption;
	muffler?: ColorOption;
	buttons?: ColorOption;
	snow?: ColorOption;
	note?: ColorOption;
	broom?: ColorOption;
	mikan?: ColorOption;
	leaf?: ColorOption;
};

export function drawSnowman(
	poco: PocoPrototype,
	options: SnowmanStyle = {},
	position?: { x: number; y: number },
) {
	const black = createBlack(poco);

	type RecursiveRequired<T> = {
		[P in keyof T]-?: RecursiveRequired<T[P]>;
	};
	const defaults: RecursiveRequired<SnowmanStyle> = {
		body: { isWhite: true, color: black },
		eyes: { enabled: true, color: black },
		mouth: { enabled: true, shape: "smile" },
		nose: { enabled: false, color: black },
		sweat: { enabled: false, color: black },
		arms: { enabled: false, color: black },
		hat: { enabled: false, color: black },
		muffler: { enabled: false, color: black },
		buttons: { enabled: false, color: black },
		snow: { enabled: false, color: black },
		note: { enabled: false, color: black },
		broom: { enabled: false, color: black },
		mikan: { enabled: false, color: black },
		leaf: { enabled: false, color: black },
	};
	const settings = {
		body: { ...defaults.body, ...options.body },
		eyes: { ...defaults.eyes, ...options.eyes },
		mouth: { ...defaults.mouth, ...options.mouth },
		nose: { ...defaults.nose, ...options.nose },
		sweat: { ...defaults.sweat, ...options.sweat },
		arms: { ...defaults.arms, ...options.arms },
		hat: { ...defaults.hat, ...options.hat },
		muffler: { ...defaults.muffler, ...options.muffler },
		buttons: { ...defaults.buttons, ...options.buttons },
		snow: { ...defaults.snow, ...options.snow },
		note: { ...defaults.note, ...options.note },
		broom: { ...defaults.broom, ...options.broom },
		mikan: { ...defaults.mikan, ...options.mikan },
		leaf: { ...defaults.leaf, ...options.leaf },
	};

	// TODO: Black snowman, stroke, fill
	if (settings.body.isWhite) {
		renderOutline(poco, createBodyOutline(), settings.body.color, position);
	}
	if (settings.eyes.enabled) {
		renderOutline(poco, createEyesOutline(), settings.eyes.color, position);
	}
	if (settings.nose.enabled) {
		renderOutline(poco, createNoseOutline(), settings.nose.color, position);
	}
	if (settings.mouth.enabled) {
		renderOutline(
			poco,
			createMouthOutline(settings.mouth.shape),
			black,
			position,
		);
	}
	if (settings.hat.enabled) {
		renderOutline(poco, createHatOutline(), settings.hat.color, position);
	}
	if (settings.sweat.enabled) {
		renderOutline(poco, createSweatOutline(), settings.sweat.color, position);
	}
	if (settings.muffler.enabled) {
		renderOutline(
			poco,
			createMufflerOutline(),
			settings.muffler.color,
			position,
		);
	}
	if (settings.arms.enabled) {
		const arms = createArmsOutlines();
		renderOutline(poco, arms.right, settings.arms.color, position);
		renderOutline(poco, arms.left, settings.arms.color, position);
	}
	if (settings.broom.enabled) {
		const broom = createBroomOutlines();
		renderOutline(poco, broom.handle, settings.broom.color, position);
		renderOutline(poco, broom.bristles, settings.broom.color, position);
	}
	if (settings.mikan.enabled) {
		renderOutline(poco, createMikanOutline(), settings.mikan.color, position);
		if (settings.leaf.enabled) {
			renderOutline(poco, createLeafOutline(), settings.leaf.color, position);
		}
	}
	if (settings.buttons.enabled) {
		renderOutline(
			poco,
			createButtonsOutline(settings.muffler.enabled),
			settings.buttons.color,
			position,
		);
	}
	if (settings.snow.enabled) {
		renderOutline(
			poco,
			createSnowOutline(settings.broom.enabled, settings.note.enabled),
			settings.snow.color,
			position,
		);
	}
	if (settings.note.enabled) {
		const note = createNoteOutlines();
		renderOutline(poco, note.head, settings.note.color, position);
		renderOutline(poco, note.wave, settings.note.color, position);
	}
}
