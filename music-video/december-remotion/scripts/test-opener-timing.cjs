const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: {module: ts.ModuleKind.CommonJS},
  }).outputText, filename);
};
const {MAIN_SONG} = require('../src/song.ts');
const {getLinePlainText} = require('../src/types.ts');
const {getKeystrokeSchedule, getSmoothCaretState} = require('../src/gimbal.ts');
const {glyphOpacity, isInitialRevealGlyph} = require('../src/initialReveal.ts');
const line = MAIN_SONG.lines.find((entry) => entry.id === 'phrase-1');
const text = getLinePlainText(line);
for (let frame = 0; frame < 300; frame++) {
  assert.equal(getSmoothCaretState(line, frame / 60).typedCount, 0,
    `frame ${frame}: opener must remain empty before vocal onset`);
}
const visible = (frame) => text.slice(0, getSmoothCaretState(line, frame / 60).typedCount);
assert(!visible(299).includes('penis'));
assert(visible(300).includes('penis'), 'complete first word must be visible at exactly 5 seconds');
// This is the opacity helper directly used by CodeLine's glyph JSX, not just schedule visibility.
for (let i = 0; i < line.initialRevealChars; i++) {
  assert.equal(isInitialRevealGlyph(line, i, 299 / 60), false);
  assert.equal(glyphOpacity(line, i, 5, 0), 1, `glyph ${i} must be fully opaque at onset`);
}
assert.equal(glyphOpacity(line, line.initialRevealChars, 5, 0), 0.25, 'later glyph fade preserved');
assert.equal(glyphOpacity(MAIN_SONG.lines.find(l => l.id === 'phrase-2'), 0, 8, 0), 0.25);
assert(getKeystrokeSchedule(line).every((time) => time >= 5));
assert(getSmoothCaretState(line, 6).typedCount > getSmoothCaretState(line, 5).typedCount);
assert.equal(getSmoothCaretState(line, line.endSec).typedCount, text.length);
assert.equal(line.endSec, 7.239999999999999);
assert.equal(line.lyricSubtitle, 'penis never permanent');
assert.equal(text, 'unreachable!("penis never permanent");');
// Before-fix snapshot contract: all metadata, tokens, later lines and timings
// remain byte-for-byte equivalent in JSON, excluding the two intended fields.
const contract = JSON.parse(JSON.stringify(MAIN_SONG));
const opener = contract.lines.find((entry) => entry.id === 'phrase-1');
delete opener.startSec;
delete opener.initialRevealChars;
assert.equal(crypto.createHash('sha256').update(JSON.stringify(contract)).digest('hex'),
  'c53eec4d805ab84e293a5936aefe271b0f30858f8a661bdd058380aceda2f73f');
console.log('PASS: frames 0..299 empty; complete penis at frame 300; continued typing at frame 360; unchanged song contract');
