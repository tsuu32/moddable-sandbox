import type { PocoPrototype } from "commodetto/Poco";

export function createBlack(poco: PocoPrototype) {
	return poco.makeColor(0, 0, 0);
}

export function createRed(poco: PocoPrototype) {
	return poco.makeColor(255, 0, 0);
}

export function createGreen(poco: PocoPrototype) {
	return poco.makeColor(0, 255, 0);
}

export function createBlue(poco: PocoPrototype) {
	return poco.makeColor(0, 0, 255);
}

export function createWhite(poco: PocoPrototype) {
	return poco.makeColor(255, 255, 255);
}

export function createOrange(poco: PocoPrototype) {
	return poco.makeColor(255, 183, 76);
}

export function createBrown(poco: PocoPrototype) {
	return poco.makeColor(139, 97, 56);
}

export function createDarkBrown(poco: PocoPrototype) {
	return poco.makeColor(99, 62, 28);
}

export function createCyan(poco: PocoPrototype) {
	return poco.makeColor(120, 180, 255);
}

export function createSnowBlue(poco: PocoPrototype) {
	return poco.makeColor(215, 232, 255);
}
