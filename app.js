'use strict';

const el = id => document.getElementById(id);
const storageKey = 'hk-tenancy-guard.language';
const stateKey = 'hk-tenancy-guard.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  startDate: '2026-01-01',
  termPreset: '12+12',
  noticePeriod: '1m',
  breakRule: 'after-fixed',
  monthlyRent: 18000,
  depositMonths: 2,
  advanceMonths: 1,
  isSdu: false,
  leaseMode: 'inclusive',
  payers: defaultPayers('inclusive'),
  checked: defaultChecked()
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatHkd(amount) {
  const n = Number(amount);
  return 'HK$' + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'hk-tenancy-guard', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderTimeline(tenancy, t) {
  const svg = el('timelineSvg');
  if (!svg) return;
  const W = 640;
  const left = 24;
  const right = W - 24;
  const span = right - left;
  const barY = 34;
  const barH = 12;

  const fixedRatio = tenancy.fixedDays / tenancy.totalDays;
  const fixedW = Math.max(8, Math.round(span * fixedRatio));
  const openW = Math.max(0, span - fixedW);
  const todayRatio = tenancy.elapsedDays / tenancy.totalDays;
  const todayX = left + Math.round(span * todayRatio);

  const nodes = [];

  // Fixed term bar (warm amber-sand)
  nodes.push(svgEl('rect', {
    x: left, y: barY, width: fixedW, height: barH,
    rx: openW > 0 ? 4 : 6, fill: '#d9a441', 'fill-opacity': 0.85
  }));

  // Breakable term bar (sage green)
  if (openW > 0) {
    nodes.push(svgEl('rect', {
      x: left + fixedW + 2, y: barY, width: Math.max(4, openW - 2), height: barH,
      rx: 4, fill: '#2f5746', 'fill-opacity': 0.88
    }));
  }

  // Labels above/below
  nodes.push(svgEl('text', {
    x: left, y: 18, 'text-anchor': 'start', fill: '#5b665e', 'font-size': 11
  }, `${t.timelineStart} ${tenancy.config.startDate}`));

  if (openW > 0) {
    const splitX = left + fixedW;
    nodes.push(svgEl('line', {
      x1: splitX, y1: barY - 4, x2: splitX, y2: barY + barH + 4,
      stroke: '#252f28', 'stroke-width': 1.5
    }));
    nodes.push(svgEl('text', {
      x: Math.min(right - 70, Math.max(left + 70, splitX)), y: 62,
      'text-anchor': 'middle', fill: '#252f28', 'font-size': 11, 'font-weight': 600
    }, `${t.timelineFixedEnd} ${tenancy.fixedEndDate}`));
  }

  nodes.push(svgEl('text', {
    x: right, y: 18, 'text-anchor': 'end', fill: '#5b665e', 'font-size': 11
  }, `${t.timelineExpiry} ${tenancy.leaseEndDate}`));

  // Today marker dot
  nodes.push(svgEl('circle', {
    cx: todayX, cy: barY + barH / 2, r: 6.5,
    fill: '#fffef9', stroke: '#a63429', 'stroke-width': 2.5
  }));
  nodes.push(svgEl('text', {
    x: Math.min(right - 16, Math.max(left + 16, todayX)), y: barY - 7,
    'text-anchor': 'middle', fill: '#a63429', 'font-size': 10.5, 'font-weight': 700
  }, t.timelineToday));

  svg.replaceChildren(...nodes);
}

function payerLabel(payer, t) {
  if (payer === 'landlord') return t.payerLandlord;
  if (payer === 'tenant') return t.payerTenant;
  return t.payerSplit;
}

function feeTitle(key, t) {
  const map = {
    mgmt: t.feeMgmt,
    rates: t.feeRates,
    govRent: t.feeGovRent,
    utilities: t.feeUtilities,
    stampCr109: t.feeStampCr109,
    repairs: t.feeRepairs
  };
  return map[key] || key;
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const tenancy = evaluateTenancy(state);
  const finance = evaluateDepositAndFees(state);
  state = finance.config;

  // Hero card
  const pill = el('statusPill');
  const phaseLabels = {
    fixed: t.phaseFixed,
    breakable: t.phaseBreakable,
    'fixed-only': t.phaseFixedOnly,
    expired: t.phaseExpired
  };
  pill.dataset.status = tenancy.phase;
  pill.textContent = phaseLabels[tenancy.phase];

  el('safeMoveOutDate').textContent = tenancy.earliestMoveOutDate;
  el('earliestNoticeLine').textContent = tenancy.earliestNoticeDate
    ? `${t.earliestNoticePrefix} ${tenancy.earliestNoticeDate}`
    : t.noBreakClause;

  let todayNote = '';
  if (tenancy.todayDate < state.startDate) {
    todayNote = t.todayNoteBeforeStart.replace('{d}', String(diffDays(tenancy.todayDate, state.startDate)));
  } else if (tenancy.phase === 'expired') {
    todayNote = t.todayNoteExpired.replace('{d}', String(Math.abs(tenancy.daysToLeaseEnd)));
  } else if (tenancy.phase === 'fixed-only') {
    todayNote = t.todayNoteFixedOnly.replace('{d}', String(Math.max(0, tenancy.daysToLeaseEnd)));
  } else if (tenancy.phase === 'fixed') {
    todayNote = t.todayNoteBefore.replace('{d}', String(tenancy.daysUntilNotice));
  } else {
    todayNote = t.todayNoteBreakable.replace('{date}', tenancy.ifNoticeTodayMoveOut);
  }
  el('todayStatusLine').textContent = todayNote;
  renderTimeline(tenancy, t);

  // Inputs & active pills
  const startInput = el('startDate');
  if (document.activeElement !== startInput) startInput.value = state.startDate;
  const rentInput = el('monthlyRent');
  if (document.activeElement !== rentInput) rentInput.value = String(state.monthlyRent);

  for (const btn of document.querySelectorAll('[data-term]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.term === state.termPreset));
  }
  for (const btn of document.querySelectorAll('[data-notice]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.notice === state.noticePeriod));
  }
  for (const btn of document.querySelectorAll('[data-break-rule]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.breakRule === state.breakRule));
  }
  const depCombo = `${state.depositMonths}+${state.advanceMonths}`;
  for (const btn of document.querySelectorAll('[data-dep]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.dep === depCombo));
  }
  el('sduBtn').setAttribute('aria-pressed', String(state.isSdu));
  for (const btn of document.querySelectorAll('[data-lease-mode]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.leaseMode === state.leaseMode));
  }

  // Key dates
  el('dateFixedEnd').textContent = tenancy.fixedEndDate;
  el('dateBreakStart').textContent = tenancy.breakStartDate || t.keyDatesNone;
  el('dateLeaseEnd').textContent = tenancy.leaseEndDate;

  // Deposit & Stamp duty breakdown
  el('bdDeposit').textContent = formatHkd(finance.depositAmount);
  el('bdAdvance').textContent = formatHkd(finance.advanceAmount);
  el('bdUpfront').textContent = formatHkd(finance.upfrontTotal);
  el('bdStampDuty').textContent = `${formatHkd(finance.totalStampDuty)} / ${formatHkd(finance.stampDutyHalf)}`;

  const warn = el('depositWarn');
  if (finance.depositExceedsSduCap) {
    warn.hidden = false;
    warn.textContent = t.sduWarn;
  } else if (finance.depositExceedsMarket) {
    warn.hidden = false;
    warn.textContent = t.marketWarn;
  } else {
    warn.hidden = true;
    warn.textContent = '';
  }

  // Checklist
  el('checklistProgress').textContent = t.checklistProgress
    .replace('{done}', String(finance.checkedCount))
    .replace('{total}', String(finance.totalChecklistCount));
  for (const key of FEE_ORDER) {
    const chk = document.querySelector(`[data-fee-check="${key}"]`);
    if (chk) chk.setAttribute('aria-pressed', String(Boolean(state.checked[key])));
    const pillBtn = document.querySelector(`[data-fee-payer="${key}"]`);
    if (pillBtn) {
      const p = state.payers[key];
      pillBtn.dataset.payer = p;
      pillBtn.textContent = payerLabel(p, t);
      pillBtn.setAttribute('aria-label', t.payerAria.replace('{item}', feeTitle(key, t)));
    }
  }
}

// Event wiring
el('startDate').onchange = () => {
  if (!isValidYmd(el('startDate').value)) {
    el('startDate').value = state.startDate;
    return;
  }
  state = normalizeConfig({ ...state, startDate: el('startDate').value });
  saveState();
  render();
};

for (const btn of document.querySelectorAll('[data-term]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, termPreset: btn.dataset.term });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-notice]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, noticePeriod: btn.dataset.notice });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-break-rule]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, breakRule: btn.dataset.breakRule });
    saveState();
    render();
  };
}

function updateRent(next) {
  state = normalizeConfig({ ...state, monthlyRent: next });
  saveState();
  render();
}

el('rentDown').onclick = () => updateRent(state.monthlyRent - 500);
el('rentUp').onclick = () => updateRent(state.monthlyRent + 500);
el('monthlyRent').oninput = () => {
  const v = Number(el('monthlyRent').value);
  if (Number.isFinite(v) && v >= 1000) updateRent(v);
};
el('monthlyRent').onblur = () => { el('monthlyRent').value = String(state.monthlyRent); };

for (const btn of document.querySelectorAll('[data-dep]')) {
  btn.onclick = () => {
    const preset = DEPOSIT_PRESETS[btn.dataset.dep];
    if (!preset) return;
    state = normalizeConfig({ ...state, ...preset });
    saveState();
    render();
  };
}

el('sduBtn').onclick = () => {
  state = normalizeConfig({ ...state, isSdu: !state.isSdu });
  saveState();
  render();
};

for (const btn of document.querySelectorAll('[data-lease-mode]')) {
  btn.onclick = () => {
    const mode = btn.dataset.leaseMode;
    state = normalizeConfig({ ...state, leaseMode: mode, payers: defaultPayers(mode) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-fee-check]')) {
  btn.onclick = () => {
    const key = btn.dataset.feeCheck;
    state = normalizeConfig({
      ...state,
      checked: { ...state.checked, [key]: !state.checked[key] }
    });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-fee-payer]')) {
  btn.onclick = () => {
    const key = btn.dataset.feePayer;
    const idx = PAYER_CYCLE.indexOf(state.payers[key]);
    const next = PAYER_CYCLE[(idx + 1) % PAYER_CYCLE.length];
    state = normalizeConfig({
      ...state,
      payers: { ...state.payers, [key]: next }
    });
    saveState();
    render();
  };
}

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const tenancy = evaluateTenancy(state);
  const finance = evaluateDepositAndFees(state);
  const noticeLabel = state.noticePeriod === '2m' ? t.notice2m : state.noticePeriod === '14d' ? t.notice14d : t.notice1m;
  const ruleLabel = state.breakRule === 'before-fixed' ? t.ruleBeforeFixed : t.ruleAfterFixed;
  const modeLabel = state.leaseMode === 'exclusive' ? t.leaseModeExclusive : t.leaseModeInclusive;
  const feeSummary = FEE_ORDER.map(k => `${feeTitle(k, t)}: ${payerLabel(state.payers[k], t)}`).join('; ');
  const text = t.summaryTemplate
    .replace('{start}', state.startDate)
    .replace('{term}', state.termPreset)
    .replace('{notice}', noticeLabel)
    .replace('{rule}', ruleLabel)
    .replace('{fixedEnd}', tenancy.fixedEndDate)
    .replace('{earliestNotice}', tenancy.earliestNoticeDate || t.keyDatesNone)
    .replace('{moveOut}', tenancy.earliestMoveOutDate)
    .replace('{expiry}', tenancy.leaseEndDate)
    .replace('{rent}', state.monthlyRent.toLocaleString('en-US'))
    .replace('{depAdv}', `${state.depositMonths}+${state.advanceMonths}`)
    .replace('{upfront}', finance.upfrontTotal.toLocaleString('en-US'))
    .replace('{dep}', finance.depositAmount.toLocaleString('en-US'))
    .replace('{adv}', finance.advanceAmount.toLocaleString('en-US'))
    .replace('{duty}', finance.totalStampDuty.toLocaleString('en-US'))
    .replace('{dutyHalf}', finance.stampDutyHalf.toLocaleString('en-US'))
    .replace('{mode}', modeLabel)
    .replace('{fees}', feeSummary);
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = JSON.parse(JSON.stringify(state));
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
