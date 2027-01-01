/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.hkTenancyGuardCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('hk-tenancy-guard: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "hk-tenancy-guard-2026",
    region: "HK",
    taxYear: 2026,
    effectiveFrom: "2022-01-22",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-01",
    authority: "Rating and Valuation Department (RVD) & Inland Revenue Department (IRD), HKSAR — Landlord and Tenant (Consolidation) Ordinance (Cap. 7, Part IVA) & Stamp Duty Ordinance (Cap. 117, First Schedule Head 1(2))",
    officialUrl: "https://www.rvd.gov.hk/en/our_services/part_iva.html",
    currency: "HKD",
    timeZone: "Asia/Hong_Kong"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'hk-tenancy-guard-state-v2',
    mirrorV2: 'hk-tenancy-guard-mirror-v2',
    optIn: 'hk-tenancy-guard-optin-v2',
    optInGen: 'hk-tenancy-guard-optingen-v2',
    lang: 'hk-tenancy-guard-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "currentRentHkd": "6000.00",
  "rvdIndexChangePct": "6.50",
  "tenancyType": "sdu_part_iva",
  "leaseTermMonths": "24",
  "depositMonths": "2",
  "advanceMonths": "1"
});

  const PRESETS = Object.freeze({
  "sduStd6k": {
    "currentRentHkd": "6000.00",
    "rvdIndexChangePct": "6.50",
    "tenancyType": "sdu_part_iva",
    "leaseTermMonths": "24",
    "depositMonths": "2",
    "advanceMonths": "1"
  },
  "sduCap12pct": {
    "currentRentHkd": "6000.00",
    "rvdIndexChangePct": "12.00",
    "tenancyType": "sdu_part_iva",
    "leaseTermMonths": "24",
    "depositMonths": "2",
    "advanceMonths": "1"
  },
  "sduNeg3pct": {
    "currentRentHkd": "6000.00",
    "rvdIndexChangePct": "-3.00",
    "tenancyType": "sdu_part_iva",
    "leaseTermMonths": "24",
    "depositMonths": "2",
    "advanceMonths": "1"
  },
  "flat18k1plus1": {
    "currentRentHkd": "18000.00",
    "rvdIndexChangePct": "6.50",
    "tenancyType": "general_residential",
    "leaseTermMonths": "24",
    "depositMonths": "2",
    "advanceMonths": "1"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeHkTenancyGuard: evaluate,
    evaluateRuntimeWithDrafts
  });
});
