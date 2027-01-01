import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v003');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="zh-TW"[^>]*\bdata-region="HK"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msMaxRentVal"/);
  assert.match(html, /id="msMaxPctVal"/);
  assert.match(html, /id="msStampVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual zh-TW + en dictionary completeness (including update & recovery keys)', () => {
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  const enKeys = Object.keys(messages.en).sort();
  assert.deepStrictEqual(enKeys, zhKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages['zh-TW'][k] && messages.en[k], `missing key ${k}`);
  }
});

test('T3-LOW statutory regression guards: Cap. 7 Part IVA 10% cap, mandatory negative reduction, and Cap. 117 HK$100 round-up', () => {
  const capped = calc.computeHkTenancyGuard({ ...BASE_DEFAULTS, currentRentHkd: '6000.00', rvdIndexChangePct: '12.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(capped.ok, true);
  assert.equal(capped.maxAllowedPctBps, 1000);
  assert.equal(capped.maxNewRentHkd, 660000);
  assert.equal(capped.isCapHit, true);

  const reduced = calc.computeHkTenancyGuard({ ...BASE_DEFAULTS, currentRentHkd: '6000.00', rvdIndexChangePct: '-3.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(reduced.ok, true);
  assert.equal(reduced.maxAllowedPctBps, -300);
  assert.equal(reduced.maxNewRentHkd, 582000);
  assert.equal(reduced.isMandatoryReduction, true);

  const stampRound = calc.computeHkTenancyGuard({ ...BASE_DEFAULTS, currentRentHkd: '6005.00', leaseTermMonths: '12' }, { evaluationDate: '2026-06-01' });
  assert.equal(stampRound.ok, true);
  assert.equal(stampRound.stampDutyRentBaseRawHkd, 7206000);
  assert.equal(stampRound.stampDutyRentBaseRoundedHkd, 7210000, 'Cap. 117 rent base must round UP to next HK$100');
  assert.equal(stampRound.stampDutyBaseHkd, 18100);
  assert.equal(stampRound.stampDutyTotalHkd, 18600);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeHkTenancyGuard AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeHkTenancyGuard(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal HKD, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, currentRentHkd: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, currentRentHkd: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, currentRentHkd: '500000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, currentRentHkd: '6,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, currentRentHkd: '6000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, rvdIndexChangePct: '-100.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, rvdIndexChangePct: '100.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, rvdIndexChangePct: '6.501' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, tenancyType: 'commercial' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, leaseTermMonths: '18' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, depositMonths: '4' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, advanceMonths: '2' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2022-01-21'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeHkTenancyGuard(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('hk-tenancy-guard', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/hk-tenancy-guard/');
  assert.equal(shell.getCleanShareUrl('hk-tenancy-guard', { protocol: 'https:', origin: 'https://example.test', pathname: '/hk-tenancy-guard/' }), 'https://example.test/hk-tenancy-guard/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, tenancyType: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeHkTenancyGuard(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
