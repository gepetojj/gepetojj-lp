/**
 * What the receiver hears, as LS Labs 0.1.0 computed it (`lslabs-cli
 * link-budget`): STX882 at 5 V, SRX882S, 433.92 MHz, antennas 0.8 m and 1.1 m
 * above soil, a 17 cm ground wire on both ends. One value per metre, in dBm.
 */
const RECEIVED = [
	-20.9, -24.5, -28.5, -32.3, -34.1, -35.2, -36.2, -37.2, -38.3, -39.4, -40.4,
	-41.4, -42.4, -43.3, -44.2, -45.1, -45.9, -46.7, -47.4, -48.2, -48.9, -49.5,
	-50.2, -50.8, -51.4, -52.0, -52.6, -53.2, -53.7, -54.2, -54.7, -55.2, -55.7,
	-56.2, -56.6, -57.1, -57.5, -57.9, -58.3, -58.7, -59.1, -59.5, -59.9, -60.3,
	-60.6, -61.0, -61.3, -61.7, -62.0, -62.3, -62.6, -63.0, -63.3, -63.6, -63.9,
	-64.2, -64.5, -64.7, -65.0, -65.3,
];

/** Losses in dB: 15 cm brick wall, 6 mm glass, receiver without the wire. */
export const LOSS = { brick: 3.1, glass: 0.1, bare: 15.1 };
export type Obstacle = keyof typeof LOSS;
export const OBSTACLES = Object.keys(LOSS) as Obstacle[];

/** Power below which LS Labs expects calls to start failing, in dBm. */
const THRESHOLD = -97;

export const MAX_METRES = RECEIVED.length;

export function received(metres: number, active: Obstacle[]): number {
	return active.reduce((sum, name) => sum - LOSS[name], RECEIVED[metres - 1]);
}

export function margin(metres: number, active: Obstacle[]): number {
	return received(metres, active) - THRESHOLD;
}

/** How far the table moves in the drawing, 0 at the farthest distance. */
export function tableAt(metres: number): number {
	return Math.round(100 * (1 - (metres - 1) / (MAX_METRES - 1)));
}
