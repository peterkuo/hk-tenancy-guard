'use strict';

// Hong Kong Tenancy Fixed/Break Term, 2+1 Deposit & Cap. 117 Stamp Duty Engine.
// Pure UTC calendar math to guarantee zero timezone / DST drift across browsers.

const TERM_PRESETS = Object.freeze({
  '12+12': { fixedMonths: 12, openMonths: 12 },
  '18+6': { fixedMonths: 18, openMonths: 6 },
  '6+6': { fixedMonths: 6, openMonths: 6 },
  '24+0': { fixedMonths: 24, openMonths: 0 }
});

const DEPOSIT_PRESETS = Object.freeze({
  '2+1': { depositMonths: 2, advanceMonths: 1 },
  '1+1': { depositMonths: 1, advanceMonths: 1 },
  '3+1': { depositMonths: 3, advanceMonths: 1 }
});

const FEE_ORDER = Object.freeze(['mgmt', 'rates', 'govRent', 'utilities', 'stampCr109', 'repairs']);
const PAYER_CYCLE = Object.freeze(['landlord', 'tenant', 'split']);

function defaultPayers(leaseMode) {
  return leaseMode === 'exclusive'
    ? { mgmt: 'tenant', rates: 'tenant', govRent: 'landlord', utilities: 'tenant', stampCr109: 'split', repairs: 'split' }
    : { mgmt: 'landlord', rates: 'landlord', govRent: 'landlord', utilities: 'tenant', stampCr109: 'split', repairs: 'split' };
}

function defaultChecked() {
  return { mgmt: false, rates: false, govRent: false, utilities: false, stampCr109: false, repairs: false };
}

function isValidYmd(str) {
  if (typeof str !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 1990 || y > 2100 || mo < 1 || mo > 12) return false;
  return d >= 1 && d <= daysInMonth(y, mo);
}

function parseYmd(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str).trim());
  return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
}

function formatYmd(y, m, d) {
  return String(y).padStart(4, '0') + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
}

function daysInMonth(y, m) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

function addMonths(ymd, months) {
  const { y, m, d } = parseYmd(ymd);
  const total = y * 12 + (m - 1) + months;
  const ny = Math.floor(total / 12);
  const nm = ((total % 12) + 12) % 12 + 1;
  const nd = Math.min(d, daysInMonth(ny, nm));
  return formatYmd(ny, nm, nd);
}

function addDays(ymd, days) {
  const { y, m, d } = parseYmd(ymd);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return formatYmd(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

function diffDays(fromYmd, toYmd) {
  const a = parseYmd(fromYmd);
  const b = parseYmd(toYmd);
  const msA = Date.UTC(a.y, a.m - 1, a.d);
  const msB = Date.UTC(b.y, b.m - 1, b.d);
  return Math.round((msB - msA) / 86400000);
}

function todayYmdLocal() {
  const now = new Date();
  return formatYmd(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

function clamp(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(raw = {}) {
  const presetKey = Object.hasOwn(TERM_PRESETS, raw.termPreset) ? raw.termPreset : '12+12';
  const preset = TERM_PRESETS[presetKey];
  const noticePeriod = ['1m', '2m', '14d'].includes(raw.noticePeriod) ? raw.noticePeriod : '1m';
  const breakRule = raw.breakRule === 'before-fixed' ? 'before-fixed' : 'after-fixed';
  const startDate = isValidYmd(raw.startDate) ? raw.startDate : '2026-01-01';
  const monthlyRent = Math.round(clamp(raw.monthlyRent, 1000, 500000, 18000) / 100) * 100;
  const depositMonths = Math.round(clamp(raw.depositMonths, 0, 6, 2) * 2) / 2;
  const advanceMonths = Math.round(clamp(raw.advanceMonths, 0, 3, 1) * 2) / 2;
  const isSdu = Boolean(raw.isSdu);
  const leaseMode = raw.leaseMode === 'exclusive' ? 'exclusive' : 'inclusive';

  const basePayers = defaultPayers(leaseMode);
  const payers = {};
  const checked = {};
  for (const k of FEE_ORDER) {
    const p = raw.payers?.[k];
    payers[k] = PAYER_CYCLE.includes(p) ? p : basePayers[k];
    checked[k] = Boolean(raw.checked?.[k]);
  }

  return {
    schemaVersion: 1,
    startDate,
    termPreset: presetKey,
    fixedMonths: preset.fixedMonths,
    openMonths: preset.openMonths,
    noticePeriod,
    breakRule,
    monthlyRent,
    depositMonths,
    advanceMonths,
    isSdu,
    leaseMode,
    payers,
    checked
  };
}

function applyNotice(noticeDate, noticePeriod, leaseEndDate) {
  let raw;
  if (noticePeriod === '2m') {
    raw = addDays(addMonths(noticeDate, 2), -1);
  } else if (noticePeriod === '14d') {
    raw = addDays(noticeDate, 14);
  } else {
    raw = addDays(addMonths(noticeDate, 1), -1);
  }
  return raw > leaseEndDate ? leaseEndDate : raw;
}

function evaluateTenancy(rawConfig = {}, refToday = todayYmdLocal()) {
  const cfg = normalizeConfig(rawConfig);
  const todayDate = isValidYmd(refToday) ? refToday : todayYmdLocal();
  const totalMonths = cfg.fixedMonths + cfg.openMonths;
  const fixedEndDate = addDays(addMonths(cfg.startDate, cfg.fixedMonths), -1);
  const hasBreakClause = cfg.openMonths > 0;
  const breakStartDate = hasBreakClause ? addMonths(cfg.startDate, cfg.fixedMonths) : null;
  const leaseEndDate = addDays(addMonths(cfg.startDate, totalMonths), -1);

  let earliestNoticeDate = null;
  let earliestMoveOutDate = leaseEndDate;

  if (hasBreakClause) {
    if (cfg.breakRule === 'before-fixed') {
      if (cfg.noticePeriod === '2m') earliestNoticeDate = addMonths(breakStartDate, -2);
      else if (cfg.noticePeriod === '14d') earliestNoticeDate = addDays(fixedEndDate, -14);
      else earliestNoticeDate = addMonths(breakStartDate, -1);
      if (earliestNoticeDate < cfg.startDate) earliestNoticeDate = cfg.startDate;
      earliestMoveOutDate = fixedEndDate;
    } else {
      earliestNoticeDate = breakStartDate;
      earliestMoveOutDate = applyNotice(earliestNoticeDate, cfg.noticePeriod, leaseEndDate);
    }
  }

  let phase;
  let ifNoticeTodayMoveOut = null;
  let daysUntilNotice = null;
  let daysUntilMoveOut = diffDays(todayDate, earliestMoveOutDate);

  if (todayDate > leaseEndDate) {
    phase = 'expired';
  } else if (!hasBreakClause) {
    phase = 'fixed-only';
  } else if (todayDate < earliestNoticeDate) {
    phase = 'fixed';
    daysUntilNotice = diffDays(todayDate, earliestNoticeDate);
  } else {
    phase = 'breakable';
    daysUntilNotice = 0;
    ifNoticeTodayMoveOut = applyNotice(todayDate, cfg.noticePeriod, leaseEndDate);
  }

  const totalDays = Math.max(1, diffDays(cfg.startDate, leaseEndDate) + 1);
  const fixedDays = Math.max(1, diffDays(cfg.startDate, fixedEndDate) + 1);
  const elapsedDays = Math.max(0, Math.min(totalDays, diffDays(cfg.startDate, todayDate)));

  return {
    config: cfg,
    todayDate,
    totalMonths,
    hasBreakClause,
    fixedEndDate,
    breakStartDate,
    leaseEndDate,
    earliestNoticeDate,
    earliestMoveOutDate,
    phase,
    daysUntilNotice,
    daysUntilMoveOut,
    daysToFixedEnd: diffDays(todayDate, fixedEndDate),
    daysToLeaseEnd: diffDays(todayDate, leaseEndDate),
    ifNoticeTodayMoveOut,
    totalDays,
    fixedDays,
    elapsedDays
  };
}

function evaluateDepositAndFees(rawConfig = {}) {
  const cfg = normalizeConfig(rawConfig);
  const totalMonths = cfg.fixedMonths + cfg.openMonths;
  const depositAmount = Math.round(cfg.monthlyRent * cfg.depositMonths);
  const advanceAmount = Math.round(cfg.monthlyRent * cfg.advanceMonths);
  const upfrontTotal = depositAmount + advanceAmount;

  // Stamp Duty Ordinance (Cap. 117) First Schedule Head 1(2)
  const avgAnnualRent = cfg.monthlyRent * 12;
  const totalRent = cfg.monthlyRent * totalMonths;
  let stampDutyRate;
  let stampDutyTier;
  let baseDuty;

  if (totalMonths <= 12) {
    stampDutyRate = 0.0025;
    stampDutyTier = 'le1y';
    baseDuty = totalRent * stampDutyRate;
  } else if (totalMonths <= 36) {
    stampDutyRate = 0.005;
    stampDutyTier = '1to3y';
    baseDuty = avgAnnualRent * stampDutyRate;
  } else {
    stampDutyRate = 0.01;
    stampDutyTier = 'gt3y';
    baseDuty = avgAnnualRent * stampDutyRate;
  }

  const stampDutyBaseRounded = cfg.monthlyRent > 0 ? Math.max(1, Math.ceil(baseDuty)) : 0;
  const counterpartFee = cfg.monthlyRent > 0 ? 5 : 0;
  const totalStampDuty = stampDutyBaseRounded + counterpartFee;
  const stampDutyHalf = totalStampDuty / 2;
  const agentFeeHalf = Math.round(cfg.monthlyRent * 0.5);

  const depositExceedsSduCap = cfg.isSdu && cfg.depositMonths > 2;
  const depositExceedsMarket = cfg.depositMonths > 2;
  const checkedCount = FEE_ORDER.filter(k => cfg.checked[k]).length;

  return {
    config: cfg,
    depositAmount,
    advanceAmount,
    upfrontTotal,
    stampDutyRate,
    stampDutyTier,
    stampDutyBaseRounded,
    counterpartFee,
    totalStampDuty,
    stampDutyHalf,
    agentFeeHalf,
    depositExceedsSduCap,
    depositExceedsMarket,
    checkedCount,
    totalChecklistCount: FEE_ORDER.length
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    TERM_PRESETS,
    DEPOSIT_PRESETS,
    FEE_ORDER,
    PAYER_CYCLE,
    defaultPayers,
    defaultChecked,
    isValidYmd,
    addMonths,
    addDays,
    diffDays,
    normalizeConfig,
    evaluateTenancy,
    evaluateDepositAndFees
  };
}
