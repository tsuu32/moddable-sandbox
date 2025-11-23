import Poco from "commodetto/Poco";
import { Outline } from "commodetto/outline";
import Timer from "timer";

const poco = new Poco(screen);
trace(`width: ${poco.width}, height: ${poco.height}\n`);
// width: 320, height: 240

const black = poco.makeColor(0, 0, 0);
const red = poco.makeColor(255, 0, 0);
const white = poco.makeColor(255, 255, 255);

poco.begin();
poco.fillRectangle(black, 0, 0, poco.width, poco.height);
poco.fillRectangle(
	white,
	poco.width / 4,
	poco.height / 4,
	poco.width / 2,
	poco.height / 2,
);

const path = new Outline.CanvasPath();
path.arc(0, 0, poco.width / 8, 0, 2 * Math.PI);
const outline = Outline.fill(path);
poco.blendOutline(red, 255, outline, poco.width / 2, poco.height / 2);
poco.end();

let radius = 0;

Timer.repeat(() => {
	poco.begin(poco.width / 4, poco.height / 4, poco.width / 2, poco.height / 2);
	poco.fillRectangle(
		white,
		poco.width / 4,
		poco.height / 4,
		poco.width / 2,
		poco.height / 2,
	);

	const path = new Outline.CanvasPath();
	path.arc(0, 0, radius, 0, 2 * Math.PI);
	const outline = Outline.fill(path);
	poco.blendOutline(red, 255, outline, poco.width / 2, poco.height / 2);
	poco.end();

	radius = (radius + 1) % (poco.width / 4);
}, 16);
