import Poco from "commodetto/Poco";
import {
	createBlue,
	createBrown,
	createGreen,
	createOrange,
	createRed,
	createWhite,
} from "./color.js";
import { drawSnowman } from "./scsnowman.js";

const poco = new Poco(screen);
trace(`width: ${poco.width}, height: ${poco.height}\n`); // width: 320, height: 240

const white = createWhite(poco);
const red = createRed(poco);
const brown = createBrown(poco);
const green = createGreen(poco);
const blue = createBlue(poco);
const orange = createOrange(poco);

const position = { x: poco.width / 2, y: poco.height / 2 };

poco.begin();
poco.fillRectangle(white, 0, 0, poco.width, poco.height);
drawSnowman(poco, {}, position);
poco.end();

type ButtonInput = {
	onChanged: (this: ButtonInput) => void;
	read: () => number;
};
declare const button: { a: ButtonInput; b: ButtonInput; c: ButtonInput };

button.a.onChanged = function () {
	const state = this.read();
	trace(`A state: ${state}\n`);
	if (state === 0) {
		poco.begin();
		poco.fillRectangle(white, 0, 0, poco.width, poco.height);
		drawSnowman(
			poco,
			{
				muffler: { enabled: true, color: red },
				arms: { enabled: true },
				broom: { enabled: true, color: brown },
			},
			position,
		);
		poco.end();
	} else {
		poco.begin();
		poco.fillRectangle(white, 0, 0, poco.width, poco.height);
		drawSnowman(
			poco,
			{
				muffler: { enabled: true, color: red },
				hat: { enabled: true },
				note: { enabled: true, color: red },
			},
			position,
		);
		poco.end();
	}
};
button.b.onChanged = function () {
	const state = this.read();
	trace(`B state: ${state}\n`);
	if (state === 0) {
		poco.begin();
		poco.fillRectangle(white, 0, 0, poco.width, poco.height);
		drawSnowman(
			poco,
			{
				mouth: { enabled: true, shape: "tight" },
				muffler: { enabled: true, color: green },
				nose: { enabled: true, color: orange },
			},
			position,
		);
		poco.end();
	} else {
		poco.begin();
		poco.fillRectangle(white, 0, 0, poco.width, poco.height);
		drawSnowman(
			poco,
			{
				mouth: { enabled: true, shape: "tight" },
				muffler: { enabled: true, color: green },
				nose: { enabled: true, color: orange },
			},
			position,
		);
		poco.end();
	}
};
button.c.onChanged = function () {
	const state = this.read();
	trace(`C state: ${state}\n`);
	if (state === 0) {
		poco.begin();
		poco.fillRectangle(white, 0, 0, poco.width, poco.height);
		drawSnowman(
			poco,
			{
				eyes: { enabled: false },
				mouth: { enabled: false },
				mikan: { enabled: true, color: orange },
				leaf: { enabled: true, color: green },
			},
			position,
		);
		poco.end();
	} else {
		poco.begin();
		poco.fillRectangle(white, 0, 0, poco.width, poco.height);
		drawSnowman(
			poco,
			{
				mouth: { enabled: true, shape: "frown" },
				sweat: { enabled: true, color: blue },
				muffler: { enabled: true, color: blue },
				arms: { enabled: true },
				buttons: { enabled: true },
				snow: { enabled: true },
			},
			position,
		);
		poco.end();
	}
};
