import { ScriptLine } from './types';

/** Shared with glyph JSX: explicit onset batches skip only the emergence fade. */
export function isInitialRevealGlyph(line: ScriptLine, index: number, timeSec: number): boolean {
  return timeSec >= line.startSec && index < (line.initialRevealChars ?? 0);
}

export function glyphOpacity(line: ScriptLine, index: number, timeSec: number, appear: number): number {
  return isInitialRevealGlyph(line, index, timeSec) ? 1 : 0.25 + 0.75 * appear;
}
