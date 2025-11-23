import Poco from "commodetto/Poco";
import { Outline } from "commodetto/outline";

const poco = new Poco(screen);
trace(`width: ${poco.width}, height: ${poco.height}\n`);
// width: 320, height: 240

const black = poco.makeColor(0, 0, 0);
const red = poco.makeColor(255, 0, 0);
const green = poco.makeColor(0, 255, 0);
const blue = poco.makeColor(0, 0, 255);
const white = poco.makeColor(255, 255, 255);

function drawBody() {
	const path = new Outline.CanvasPath();
	path.moveTo(50, 72);
	path.bezierCurveTo(64, 72, 76, 65, 76, 55);
	path.bezierCurveTo(76, 51, 72, 47, 67, 44);
	path.bezierCurveTo(79, 41, 84, 32, 84, 25);
	path.bezierCurveTo(84, 13, 75, 8, 68, 8);
	path.lineTo(32, 8);
	path.bezierCurveTo(25, 8, 16, 13, 16, 25);
	path.bezierCurveTo(16, 32, 21, 41, 33, 44);
	path.bezierCurveTo(28, 47, 24, 51, 24, 55);
	path.bezierCurveTo(24, 65, 36, 72, 50, 72);
	path.closePath();
	const outline = Outline.stroke(path, 2);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	poco.blendOutline(black, 255, outline, poco.width / 2, poco.height / 2);
}

function drawEyes() {
	const path = new Outline.CanvasPath();
	path.ellipse(40, 56, 2, 3, 0, 0, 2 * Math.PI);
	path.ellipse(60, 56, 2, 3, 0, 0, 2 * Math.PI);
	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	poco.blendOutline(black, 255, outline, poco.width / 2, poco.height / 2);
}

function drawNose() {
	const path = new Outline.CanvasPath();
	path.moveTo(49, 50);
	path.bezierCurveTo(52, 51, 51, 54, 48, 54);
	path.bezierCurveTo(46, 54, 40, 52, 40, 52);
	path.bezierCurveTo(39, 51, 46, 50, 49, 50);
	path.closePath();
	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	poco.blendOutline(red, 255, outline, poco.width / 2, poco.height / 2);
}

function drawMouse() {
	const path = new Outline.CanvasPath();
	path.moveTo(40, 48);
	path.bezierCurveTo(45, 45, 55, 45, 60, 48);
	const outline = Outline.stroke(path, 2);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	poco.blendOutline(black, 255, outline, poco.width / 2, poco.height / 2);
}

function drawHat() {
	const path = new Outline.CanvasPath();
	path.moveTo(58, 90);
	path.lineTo(77, 81);
	path.lineTo(74, 61);
	path.bezierCurveTo(66, 60, 50, 66, 46, 72);
	path.lineTo(58, 90);
	path.closePath();
	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	poco.blendOutline(black, 255, outline, poco.width / 2, poco.height / 2);
}

function drawMuffler(color) {
	const path = new Outline.CanvasPath();
	path.moveTo(27, 48);
	path.bezierCurveTo(42, 38, 58, 38, 73, 48);
	path.bezierCurveTo(75, 46, 76, 44, 77, 41);
	path.bezierCurveTo(77, 39, 75, 37, 73, 36);
	path.bezierCurveTo(74, 33, 74, 31, 76, 26);
	path.bezierCurveTo(75, 25, 72, 24, 66, 23);
	path.bezierCurveTo(66, 27, 65, 30, 63, 34);
	path.bezierCurveTo(42, 30, 32, 35, 24, 41);
	path.bezierCurveTo(25, 45, 26, 47, 27, 48);
	path.closePath();
	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	poco.blendOutline(color, 255, outline, poco.width / 2, poco.height / 2);
}

function drawSnowman(options) {
	poco.begin();
	poco.fillRectangle(white, 0, 0, poco.width, poco.height);
	drawBody();
	drawEyes();
	drawNose();
	drawMouse();
	drawHat();
	drawMuffler(options.muffler);
	poco.end();
}

drawSnowman({ muffler: red });

global.button.a.onChanged = function () {
	const state = this.read();
	trace(`A state: ${state}\n`);
	if (state === 0) {
		drawSnowman({ muffler: red });
	}
};
global.button.b.onChanged = function () {
	const state = this.read();
	trace(`B state: ${state}\n`);
	if (state === 0) {
		drawSnowman({ muffler: green });
	}
};
global.button.c.onChanged = function () {
	const state = this.read();
	trace(`C state: ${state}\n`);
	if (state === 0) {
		drawSnowman({ muffler: blue });
	}
};
