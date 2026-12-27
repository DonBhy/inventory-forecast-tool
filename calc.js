// Inventory & forecasting calculations. Works in the browser and in Node (for tests).
(function (root) {
  function mean(xs) { return xs.reduce((a, b) => a + b, 0) / xs.length; }
  function stdev(xs) {
    if (xs.length < 2) return 0;
    const m = mean(xs);
    return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / (xs.length - 1));
  }
  function movingAverage(xs, n) {
    const slice = xs.slice(-n);
    return mean(slice);
  }
  function weightedForecast(xs) {
    // Last 3 months weighted 0.2 / 0.3 / 0.5 (most recent heaviest).
    const s = xs.slice(-3);
    if (s.length === 1) return s[0];
    if (s.length === 2) return s[0] * 0.4 + s[1] * 0.6;
    return s[0] * 0.2 + s[1] * 0.3 + s[2] * 0.5;
  }
  function analyse(input) {
    const history = input.history.filter((x) => Number.isFinite(x) && x >= 0);
    if (history.length === 0) throw new Error('Enter at least one month of demand.');
    const avgMonthly = mean(history);
    const avgDaily = avgMonthly / 30;
    const sigmaDaily = stdev(history) / Math.sqrt(30);
    const safetyStock = input.z * sigmaDaily * Math.sqrt(input.leadTimeDays);
    const reorderPoint = avgDaily * input.leadTimeDays + safetyStock;
    const annualDemand = avgMonthly * 12;
    const eoq = Math.sqrt((2 * annualDemand * input.orderCost) / input.holdingCost);
    const ordersPerYear = annualDemand / eoq;
    const daysOfCover = avgDaily > 0 ? input.currentStock / avgDaily : Infinity;
    const forecastNext = movingAverage(history, 3);
    const forecastWeighted = weightedForecast(history);
    const status = input.currentStock <= reorderPoint ? 'REORDER NOW'
      : input.currentStock <= reorderPoint * 1.25 ? 'REORDER SOON' : 'STOCK OK';
    return { avgMonthly, avgDaily, sigmaDaily, safetyStock, reorderPoint, annualDemand, eoq, ordersPerYear, daysOfCover, forecastNext, forecastWeighted, status };
  }
  const api = { mean, stdev, movingAverage, weightedForecast, analyse };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.InventoryCalc = api;
})(typeof window !== 'undefined' ? window : globalThis);
