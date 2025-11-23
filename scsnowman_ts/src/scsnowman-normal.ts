import { Outline } from "commodetto/outline";

export function createBodyOutline() {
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
	return outline;
}

export function createEyesOutline() {
	const path = new Outline.CanvasPath();
	path.ellipse(40, 56, 2, 3, 0, 0, 2 * Math.PI);
	path.ellipse(60, 56, 2, 3, 0, 0, 2 * Math.PI);

	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export function createNoseOutline() {
	const path = new Outline.CanvasPath();
	path.moveTo(49, 50);
	path.bezierCurveTo(52, 51, 51, 54, 48, 54);
	path.bezierCurveTo(46, 54, 40, 52, 40, 52);
	path.bezierCurveTo(39, 51, 46, 50, 49, 50);
	path.closePath();

	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export type MouthShape = "smile" | "frown" | "tight";

export function createMouthOutline(shape: MouthShape = "smile") {
	const path = new Outline.CanvasPath();
	switch (shape) {
		case "smile":
			path.moveTo(40, 48);
			path.bezierCurveTo(45, 45, 55, 45, 60, 48);
			break;
		case "frown":
			path.moveTo(40, 46);
			path.bezierCurveTo(45, 49, 55, 49, 60, 46);
			break;
		case "tight":
			path.moveTo(40, 47);
			path.lineTo(60, 47);
			break;
	}

	const outline = Outline.stroke(path, 2);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export function createHatOutline() {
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
	return outline;
}

export function createMikanOutline() {
	const path = new Outline.CanvasPath();
	path.ellipse(50, 80, 15, 12, 0, 0, 2 * Math.PI);

	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export function createLeafOutline() {
	const path = new Outline.CanvasPath();
	path.moveTo(50, 93);
	path.quadraticCurveTo(58, 95, 65, 88);
	path.quadraticCurveTo(50, 87, 50, 93);
	path.closePath();

	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export function createBroomOutlines() {
	const handle = new Outline.CanvasPath();
	handle.moveTo(3, 6);
	handle.lineTo(12, 50);
	const bristles = [
		[11, 50, 6, 75],
		[12, 50, 12, 72],
		[12, 50, 18, 76],
		[12, 50, 21, 70],
		[13, 50, 27, 74],
	];
	const path = new Outline.CanvasPath();
	bristles.forEach(([x1, y1, x2, y2]) => {
		path.moveTo(x1, y1);
		path.lineTo(x2, y2);
	});

	const handleOutline = Outline.stroke(handle, 5);
	handleOutline.scale(1, -1);
	handleOutline.translate(-50, 50);
	const bristleOutline = Outline.stroke(path, 3);
	bristleOutline.scale(1, -1);
	bristleOutline.translate(-50, 50);
	return { handle: handleOutline, bristles: bristleOutline };
}

export function createArmsOutlines() {
	const rightArm = new Outline.CanvasPath();
	rightArm.moveTo(20, 31);
	rightArm.bezierCurveTo(19, 33, 14, 41, 13, 42);
	rightArm.bezierCurveTo(12, 43, 10, 43, 7, 44);
	rightArm.bezierCurveTo(4, 46, 6, 46, 8, 46);
	rightArm.bezierCurveTo(9, 46, 11, 44, 12, 44);
	rightArm.bezierCurveTo(14, 46, 14, 47, 15, 49);
	rightArm.bezierCurveTo(16, 51, 16, 49, 16, 48);
	rightArm.bezierCurveTo(16, 46, 14, 44, 15, 43);
	rightArm.bezierCurveTo(16, 42, 21, 35, 22, 33);
	rightArm.bezierCurveTo(23, 31, 21, 30, 20, 31);
	rightArm.closePath();
	const leftArm = new Outline.CanvasPath();
	leftArm.moveTo(80, 31);
	leftArm.bezierCurveTo(81, 33, 86, 41, 87, 42);
	leftArm.bezierCurveTo(88, 43, 90, 43, 93, 44);
	leftArm.bezierCurveTo(96, 46, 94, 46, 92, 46);
	leftArm.bezierCurveTo(91, 46, 89, 44, 88, 44);
	leftArm.bezierCurveTo(86, 46, 86, 47, 85, 49);
	leftArm.bezierCurveTo(84, 51, 84, 49, 84, 48);
	leftArm.bezierCurveTo(84, 46, 86, 44, 85, 43);
	leftArm.bezierCurveTo(84, 42, 79, 35, 78, 33);
	leftArm.bezierCurveTo(77, 31, 79, 30, 80, 31);
	leftArm.closePath();

	const rightArmOutline = Outline.fill(rightArm);
	rightArmOutline.scale(1, -1);
	rightArmOutline.translate(-50, 50);
	const leftArmOutline = Outline.fill(leftArm);
	leftArmOutline.scale(1, -1);
	leftArmOutline.translate(-50, 50);
	return { right: rightArmOutline, left: leftArmOutline };
}

export function createMufflerOutline() {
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
	return outline;
}

export function createSweatOutline() {
	const path = new Outline.CanvasPath();
	path.moveTo(70, 56);
	path.bezierCurveTo(64, 46, 75, 46, 70, 56);
	path.closePath();

	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export function createButtonsOutline(withMuffler: boolean) {
	const path = new Outline.CanvasPath();
	if (withMuffler) {
		path.arc(50, 16, 3, 0, 2 * Math.PI);
		path.arc(50, 26, 3, 0, 2 * Math.PI);
	} else {
		path.arc(50, 17, 3, 0, 2 * Math.PI);
		path.arc(50, 29, 3, 0, 2 * Math.PI);
	}

	const outline = Outline.fill(path);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export function createSnowOutline(withBroom: boolean, withNote: boolean) {
	const snows = [];
	if (withBroom) {
		snows.push([13, 81]);
	} else {
		snows.push([7, 28], [13, 55]);
		if (!withNote) {
			snows.push([8, 68], [23, 76]);
		}
	}
	snows.push([42, 89], [74, 89], [88, 73], [92, 53], [94, 23]);
	const path = new Outline.CanvasPath();
	snows.forEach(([x, y]) => {
		path.arc(x, y, 4, 0, 2 * Math.PI);
	});

	const outline = Outline.stroke(path, 2);
	outline.scale(1, -1);
	outline.translate(-50, 50);
	return outline;
}

export function createNoteOutlines() {
	const head = new Outline.CanvasPath();
	head.moveTo(11.9, 78.9);
	head.bezierCurveTo(11.4, 78.8, 11.4, 78.8, 11.5, 78.1);
	head.bezierCurveTo(12.2, 74.0, 12.4, 73.2, 12.5, 72.8);
	head.bezierCurveTo(12.7, 71.7, 12.7, 71.7, 11.8, 71.7);
	head.bezierCurveTo(10.5, 71.7, 9.6, 70.9, 9.6, 69.8);
	head.bezierCurveTo(9.6, 69.1, 10.0, 68.6, 10.6, 68.3);
	head.bezierCurveTo(11.6, 67.9, 13.1, 68.7, 13.4, 69.8);
	head.bezierCurveTo(13.5, 70.0, 13.4, 71.0, 13.2, 72.0);
	head.bezierCurveTo(12.6, 75.2, 12.5, 76.4, 12.4, 76.8);
	head.bezierCurveTo(12.4, 77.3, 12.4, 77.3, 13.2, 77.3);
	head.bezierCurveTo(14.1, 77.4, 14.5, 77.1, 14.8, 76.4);
	head.bezierCurveTo(15.0, 76.0, 15.4, 75.8, 15.5, 76.1);
	head.bezierCurveTo(15.6, 76.1, 15.5, 76.6, 15.3, 77.1);
	head.bezierCurveTo(15.1, 78.0, 14.6, 78.5, 13.9, 78.9);
	head.bezierCurveTo(13.6, 79.1, 12.6, 79.1, 11.9, 78.9);
	head.closePath();

	const wave = new Outline.CanvasPath();
	wave.moveTo(23.5, 77.0);
	wave.bezierCurveTo(23.4, 76.9, 23.2, 76.5, 23.1, 76.1);
	wave.bezierCurveTo(22.8, 75.0, 22.3, 74.9, 21.0, 76.0);
	wave.bezierCurveTo(20.3, 76.6, 20.1, 76.6, 19.5, 76.6);
	wave.bezierCurveTo(18.6, 76.6, 17.9, 76.1, 17.4, 75.0);
	wave.bezierCurveTo(17.0, 74.2, 16.9, 73.8, 17.2, 73.5);
	wave.bezierCurveTo(17.6, 73.2, 17.9, 73.4, 18.3, 74.1);
	wave.bezierCurveTo(18.7, 75.0, 19.1, 75.5, 19.4, 75.5);
	wave.bezierCurveTo(19.6, 75.5, 20.0, 75.2, 20.3, 74.9);
	wave.bezierCurveTo(21.0, 74.3, 22.0, 73.8, 22.5, 73.8);
	wave.bezierCurveTo(23.1, 73.8, 23.7, 74.2, 24.1, 74.9);
	wave.bezierCurveTo(24.5, 75.7, 24.6, 76.6, 24.2, 77.0);
	wave.bezierCurveTo(23.9, 77.2, 23.8, 77.2, 23.5, 77.0);
	wave.closePath();

	const headOutline = Outline.fill(head);
	headOutline.scale(1, -1);
	headOutline.translate(-50, 50);
	const waveOutline = Outline.fill(wave);
	waveOutline.scale(1, -1);
	waveOutline.translate(-50, 50);
	return { head: headOutline, wave: waveOutline };
}
