export type LogEntry = {
	id: number;
	time: string;
	event: string;
	detail: string;
	note: string;
};

let sequence = 0;

/** Prepend an entry to a log, keeping only the `max` most recent ones (newest first). */
export const appendEntry = (
	entries: LogEntry[],
	event: string,
	detail = '',
	note = '',
	max = 6
): LogEntry[] =>
	[
		{ id: ++sequence, time: new Date().toLocaleTimeString('en-GB'), event, detail, note },
		...entries
	].slice(0, max);

/** Describe the DOM event handed to `onEnter` / `onLeave` (`undefined` means "programmatic"). */
export const describeEvent = (event?: Event): { detail: string; note: string } =>
	event
		? { detail: event.type, note: event.constructor.name }
		: { detail: 'undefined', note: 'programmatic' };
