// ==UserScript==
// @name         Injecticator (PoC)
// @namespace    https://example.local/
// @version      0.1.0
// @description  Auto-inject default indicators into TradingView widgets (Proof of Concept).
// @match        https://app.pear.garden/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  const tag = '[Injecticator] v0.1.0';
  const log = (...a) => console.log(tag, ...a);

  const DEFAULTS = {
    interval: '60',
    theme: 'dark',
    studies: [
      { type: 'Relative Strength Index', inputs: { length: 14 } },
      { type: 'Moving Average Exponential', inputs: { length: 21 } },
      { type: 'Moving Average Exponential', inputs: { length: 55 }, styles: { 'plot.color': '#FFFF00' } },
      { type: 'Moving Average Exponential', inputs: { length: 89 }, styles: { 'plot.color': '#FFFFFF' } },
      { type: 'Moving Average Exponential', inputs: { length: 200 }, styles: { 'plot.color': '#FF0000' } },
    ],
  };

  function addDefaultsOnce(widget) {
    if (widget.__injecticatorApplied) return;
    widget.__injecticatorApplied = true;
    widget.onChartReady(() => {
      const chart = widget.activeChart && widget.activeChart();
      if (!chart) return;
      log('chart ready → adding PoC defaults');
      for (const s of DEFAULTS.studies) {
        try {
          chart.createStudy(s.type, false, false, s.inputs || {}, s.styles || {});
          log('study requested', s.type, s.inputs || {}, s.styles || {});
        } catch (e) {
          console.warn(tag, 'createStudy failed for', s.type, e);
        }
      }
    });
  }

  function hook(ctx) {
    if (!ctx.TradingView || !ctx.TradingView.widget) return false;
    if (ctx.TradingView.__injecticatorHookedV010) return true;
    const Original = ctx.TradingView.widget;
    ctx.TradingView.widget = function(config) {
      const before = Object.assign({}, config);
      const cfg = Object.assign({}, config);
      cfg.theme = cfg.theme || DEFAULTS.theme;
      cfg.interval = cfg.interval || DEFAULTS.interval;
      const w = new Original(cfg);
      addDefaultsOnce(w);
      log('constructed widget; config', { before, after: { theme: cfg.theme, interval: cfg.interval } });
      return w;
    };
    ctx.TradingView.__injecticatorHookedV010 = true;
    log('TradingView.widget hooked (PoC)');
    return true;
  }

  const tryHook = () => hook(window);
  new MutationObserver(tryHook).observe(document, { subtree: true, childList: true });
  tryHook();
})();
