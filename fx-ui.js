(function () {
  const DISPLAY_MODE_STORAGE_KEY = 'study-program-finder.fx.display-mode';
  const LIVE_RATES_URL = 'https://open.er-api.com/v6/latest/USD';
  const FALLBACK_RATES_URL = './data/fx_rates_fallback.json';
  const REFERENCE_CODES = ['USD', 'GBP', 'EUR', 'HKD', 'SGD'];

  const state = {
    displayMode: loadDisplayMode(),
    meta: null,
    onChange: null,
    bound: false,
  };

  function isEn() {
    return window.SPF_I18N?.getLang?.() === 'en';
  }

  function hasCjk(str) {
    return /[\u4e00-\u9fff]/.test(String(str || ''));
  }

  function loadDisplayMode() {
    try {
      return localStorage.getItem(DISPLAY_MODE_STORAGE_KEY) === 'rmb' ? 'rmb' : 'original';
    } catch {
      return 'original';
    }
  }

  function saveDisplayMode(mode) {
    try {
      localStorage.setItem(DISPLAY_MODE_STORAGE_KEY, mode);
    } catch {
      // ignore localStorage failure
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function formatDisplayDate(dateLike) {
    if (!dateLike) return isEn() ? 'TBD' : '数据缺失';
    const isoMatch = String(dateLike).match(/(\d{4})-(\d{2})-(\d{2})/);
    if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;

    const parsed = new Date(dateLike);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }

    return escapeHtml(String(dateLike));
  }

  function formatOriginalAmount(amount, currency) {
    return `${currency || 'N/A'} ${Number(amount).toLocaleString('en-US')}`;
  }

  function formatCnyAmount(amount) {
    return `¥${Math.round(amount).toLocaleString('en-US')}`;
  }

  function formatRateValue(value) {
    if (!Number.isFinite(value)) return '—';
    if (value >= 100) return value.toFixed(2);
    if (value >= 10) return value.toFixed(3);
    return value.toFixed(4);
  }

  function formatTuitionPeriod(period) {
    const en = isEn();
    const key = String(period || '').trim().toLowerCase();
    if (!key || key === 'unknown') return en ? 'TBD' : '待核实';
    if (key === 'total') return en ? 'Total' : '总学费';
    if (key === 'year' || key === 'annual' || key === 'per_year' || key === 'yearly') return en ? 'Per Year' : '每学年';
    if (key === 'semester' || key === 'term') return en ? 'Per Term' : '每学期';
    return period;
  }

  function normalizeMeta(payload, isFallback) {
    return {
      isFallback,
      providerLabel: payload.provider_label || 'ExchangeRate-API Open Access',
      providerUrl: payload.provider_url || payload.provider || 'https://www.exchangerate-api.com',
      documentationUrl: payload.documentation_url || payload.documentation || 'https://www.exchangerate-api.com/docs/free',
      attributionHtml: payload.attribution_html || '<a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">Rates By Exchange Rate API</a>',
      baseCode: payload.base_code || 'USD',
      lastUpdatedUtc: payload.time_last_update_utc || payload.last_updated_utc || '',
      fetchedDate: formatDisplayDate(payload.time_last_update_utc || payload.last_updated_utc || payload.fetched_date),
      nextUpdatedUtc: payload.time_next_update_utc || payload.next_updated_utc || '',
      rates: payload.rates || {},
      fallbackNote: payload.fallback_note || '',
      fetchedVia: payload.fetched_via || LIVE_RATES_URL,
    };
  }

  async function fetchJson(url) {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
  }

  async function loadRates() {
    try {
      const payload = await fetchJson(LIVE_RATES_URL);
      if (payload.result !== 'success') {
        throw new Error(payload['error-type'] || payload.result || 'live fetch failed');
      }
      state.meta = normalizeMeta(payload, false);
      return;
    } catch (liveError) {
      const fallbackPayload = await fetchJson(FALLBACK_RATES_URL);
      state.meta = normalizeMeta(fallbackPayload, true);
      state.meta.liveError = String(liveError);
    }
  }

  function getRateToCny(currencyCode) {
    if (!currencyCode) return null;
    const code = String(currencyCode).toUpperCase();
    if (code === 'CNY' || code === 'RMB') return 1;
    const rates = state.meta?.rates;
    if (!rates || !Number.isFinite(rates.CNY) || !Number.isFinite(rates[code])) return null;
    return rates.CNY / rates[code];
  }

  function canConvert(currencyCode) {
    return Number.isFinite(getRateToCny(currencyCode));
  }

  function getTuitionDisplay(tuition) {
    const en = isEn();
    if (!tuition || !Number.isFinite(Number(tuition.amount))) {
      return {
        label: en ? 'TBD' : '数据缺失',
        note: '',
        isConverted: false,
        canConvert: false,
        rateToCny: null,
      };
    }

    const currency = String(tuition.currency || '').toUpperCase();
    const amount = Number(tuition.amount);
    const rateToCny = getRateToCny(currency);
    const wantsRmb = state.displayMode === 'rmb';
    const useConverted = wantsRmb && Number.isFinite(rateToCny);

    if (useConverted) {
      return {
        label: formatCnyAmount(amount * rateToCny),
        note: `1 ${currency} ≈ ¥${formatRateValue(rateToCny)}`,
        isConverted: true,
        canConvert: true,
        rateToCny,
      };
    }

    const fallbackNote = wantsRmb && !Number.isFinite(rateToCny)
      ? (en ? 'FX rate unavailable' : '暂无该币种汇率')
      : '';

    return {
      label: formatOriginalAmount(amount, currency),
      note: fallbackNote,
      isConverted: false,
      canConvert: Number.isFinite(rateToCny),
      rateToCny,
    };
  }

  function renderToggleButton(tuition, compact) {
    if (!tuition || !Number.isFinite(Number(tuition.amount))) return '';
    const en = isEn();
    const currency = String(tuition.currency || '').toUpperCase();
    const hasRate = canConvert(currency);
    const showingRmb = state.displayMode === 'rmb' && hasRate;
    const nextMode = showingRmb ? 'original' : 'rmb';
    const compactLabel = showingRmb ? (currency || (en ? 'Orig' : '原币')) : '¥';
    const fullLabel = showingRmb
      ? (en ? `Switch to ${currency || 'Original'}` : `切回 ${currency || '原币'}`)
      : (en ? 'Switch to ¥ CNY' : '切换 ¥ RMB');
    const title = showingRmb
      ? (en ? `Switch back to ${currency || 'Original'}` : `切回 ${currency || '原币'}`)
      : (en ? 'Convert to ¥ CNY' : '折算为人民币');
    const baseClass = compact
      ? 'inline-flex items-center rounded-[2px] border border-paper-200 bg-paper-50 px-1.5 py-0.5 font-mono-num text-[12px] font-medium text-ink-600 hover:border-brand-300 hover:text-brand-600 transition-colors'
      : 'inline-flex items-center rounded-[3px] border border-paper-200 bg-ivory px-3 py-1 text-[13px] font-medium text-ink-700 hover:bg-paper-100 transition-colors';

    return `<button type="button" data-stop-row-click data-fx-toggle data-fx-next="${escapeHtml(nextMode)}" title="${escapeHtml(title)}" class="${baseClass}">${escapeHtml(compact ? compactLabel : fullLabel)}</button>`;
  }

  function renderReferenceHint(tuition, compact, context) {
    const en = isEn();
    const display = getTuitionDisplay(tuition);
    const hints = [];

    if (tuition?.period) {
      hints.push(formatTuitionPeriod(tuition.period));
    }
    if (display.note) {
      hints.push(display.note);
    }
    if (context === 'detail' && tuition?.note && !(en && hasCjk(tuition.note))) {
      hints.push(tuition.note);
    }
    if (context === 'detail' && state.meta?.isFallback) {
      hints.push(en ? `Fallback FX (${state.meta.fetchedDate})` : `参考回退汇率 (${state.meta.fetchedDate})`);
    }

    if (!hints.length) return '';
    const cls = compact
      ? 'mt-1 text-[12px] text-[#6A6068] font-mono-num'
      : 'mt-1.5 text-[13px] text-ink-600';
    return `<div class="${cls}">${escapeHtml(hints.join(' · '))}</div>`;
  }

  function renderTuitionDisplay(tuition, options = {}) {
    const en = isEn();
    const context = options.context || 'table';
    const display = getTuitionDisplay(tuition);
    const compact = context !== 'detail';
    const buttonHtml = renderToggleButton(tuition, compact);
    const hintHtml = renderReferenceHint(tuition, compact, context);
    const missingLabel = en ? 'TBD' : '数据缺失';
    const tuitionLabel = en ? 'Tuition' : '学费';

    if (!tuition || !Number.isFinite(Number(tuition.amount))) {
      return `
        <div class="${context === 'table' ? 'text-right' : ''}">
          <div class="text-[13px] text-ink-500">${escapeHtml(missingLabel)}</div>
        </div>
      `;
    }

    if (context === 'detail') {
      return `
        <div class="rounded-[4px] border border-paper-200 bg-ivory p-3">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="text-[13px] font-semibold text-ink-700">${escapeHtml(tuitionLabel)}</div>
              <div class="mt-1 font-mono-num text-[17px] font-semibold tracking-tight text-ink-950">${escapeHtml(display.label)}</div>
            </div>
            <div class="shrink-0" data-stop-row-click>${buttonHtml}</div>
          </div>
          ${hintHtml}
        </div>
      `;
    }

    if (context === 'card') {
      return `
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-[12px] text-ink-600">${escapeHtml(tuitionLabel)}</span>
            <span data-stop-row-click>${buttonHtml}</span>
          </div>
          <div class="mt-1 font-mono-num text-[15px] font-semibold text-ink-950">${escapeHtml(display.label)}</div>
          ${hintHtml}
        </div>
      `;
    }

    return `
      <div class="text-right">
        <div class="inline-flex items-center justify-end gap-1.5">
          <span class="font-mono-num text-[15px] font-semibold text-ink-950">${escapeHtml(display.label)}</span>
          <span class="shrink-0" data-stop-row-click>${buttonHtml}</span>
        </div>
        ${hintHtml}
      </div>
    `;
  }

  function renderGlobalToggle() {
    const container = document.querySelector('#fx-global-toggle');
    if (!container) return;

    const en = isEn();
    const originalActive = state.displayMode === 'original';
    const rmbActive = state.displayMode === 'rmb';
    const activeCls = 'bg-ink-950 text-ivory';
    const idleCls = 'bg-ivory text-ink-600 hover:bg-paper-100';

    container.innerHTML = `
      <div class="inline-flex h-[34px] shrink-0 items-center rounded-[3px] border border-paper-200 bg-ivory overflow-hidden divide-x divide-paper-200">
        <button type="button" data-fx-toggle data-fx-next="original" class="h-full px-3 text-[13px] font-medium transition-colors ${originalActive ? activeCls : idleCls}">${en ? 'Original' : '原币种'}</button>
        <button type="button" data-fx-toggle data-fx-next="rmb" class="h-full px-3 text-[13px] font-medium transition-colors ${rmbActive ? activeCls : idleCls}">${en ? '¥ CNY' : '¥ RMB'}</button>
      </div>
    `;
  }

  function renderMetaBanner() {
    const container = document.querySelector('#fx-meta-banner');
    if (!container) return;

    const en = isEn();

    if (!state.meta) {
      container.innerHTML = `<div class="rounded-[3px] border border-paper-200 bg-ivory px-3.5 py-2 text-[13px] text-ink-500">${en ? 'Loading FX rates…' : '汇率加载中…'}</div>`;
      return;
    }

    const header = state.meta.isFallback
      ? (en ? `Fallback FX rates as of ${escapeHtml(state.meta.fetchedDate)}` : `当前使用回退汇率，日期 ${escapeHtml(state.meta.fetchedDate)}`)
      : (en ? `Live FX rates as of ${escapeHtml(state.meta.fetchedDate)}` : `当前使用实时汇率，获取日期 ${escapeHtml(state.meta.fetchedDate)}`);

    const referenceText = REFERENCE_CODES
      .map((code) => {
        const rate = getRateToCny(code);
        return Number.isFinite(rate) ? `1 ${code} ≈ CNY ${formatRateValue(rate)}` : null;
      })
      .filter(Boolean)
      .join(' · ');

    const extraLine = state.meta.isFallback && state.meta.fallbackNote && !(en && hasCjk(state.meta.fallbackNote))
      ? `<div class="mt-1.5 text-[13px] text-[#7A561E]">${escapeHtml(state.meta.fallbackNote)}</div>`
      : '';

    container.innerHTML = `
      <details class="fx-meta-details rounded-[4px] border ${state.meta.isFallback ? 'border-[#DFCEAE] bg-[#F6EFE0]/70' : 'border-paper-200 bg-ivory'} px-3.5 py-2.5">
        <summary class="fx-meta-details__summary cursor-pointer text-[13px] leading-snug text-ink-600 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span class="font-semibold text-ink-800">${en ? 'FX Reference' : '参考汇率'}</span>
          <span class="font-mono-num text-ink-500">${escapeHtml(state.meta.fetchedDate)}</span>
          <span>·</span>
          <span>${en ? 'Used when converting tuition to ¥ CNY' : '切换 ¥ RMB 时按参考价折算'}</span>
          <span class="text-brand-600 hover:underline ml-auto">${en ? 'View Rates' : '展开各币种汇率'}</span>
        </summary>
        <div class="mt-2.5 space-y-1.5 border-t border-paper-200 pt-2.5 text-[13px] leading-relaxed text-ink-600">
          <div>${header} · ${en ? 'Source:' : '来源：'}<a class="text-brand-600 hover:underline" href="${escapeHtml(state.meta.providerUrl)}" target="_blank" rel="noreferrer">${escapeHtml(state.meta.providerLabel)}</a> · <a class="text-brand-600 hover:underline" href="${escapeHtml(state.meta.documentationUrl)}" target="_blank" rel="noreferrer">${en ? 'API Docs' : 'API 说明'}</a></div>
          <div class="break-words font-mono-num">${escapeHtml(referenceText)}</div>
          <div>${en ? 'Reference rates only; confirm the actual exchange rate upon payment.' : '汇率仅供参考，请以最终缴费时实际汇率为准。'}</div>
          ${extraLine}
          <div class="text-ink-500">${state.meta.attributionHtml}</div>
        </div>
      </details>
    `;
  }

  function setDisplayMode(nextMode, options = {}) {
    const mode = nextMode === 'rmb' ? 'rmb' : 'original';
    state.displayMode = mode;
    saveDisplayMode(mode);
    renderGlobalToggle();
    renderMetaBanner();
    if (options.emit !== false && typeof state.onChange === 'function') {
      state.onChange(mode);
    }
  }

  function refresh() {
    renderGlobalToggle();
    renderMetaBanner();
  }

  function bindEvents() {
    if (state.bound) return;
    state.bound = true;

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-fx-toggle]');
      if (!trigger) return;
      event.preventDefault();
      event.stopPropagation();
      setDisplayMode(trigger.getAttribute('data-fx-next') || 'original');
    });
  }

  async function init(options = {}) {
    state.onChange = typeof options.onChange === 'function' ? options.onChange : null;
    bindEvents();
    refresh();
    await loadRates();
    refresh();
    return state.meta;
  }

  window.FXUI = {
    init,
    refresh,
    renderTuitionDisplay,
    getDisplayMode: () => state.displayMode,
    getMeta: () => state.meta,
    setDisplayMode,
  };
})();
