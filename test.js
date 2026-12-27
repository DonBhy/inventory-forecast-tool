const assert = require('assert');
const { mean, movingAverage, weightedForecast, analyse } = require('./calc.js');

assert.strictEqual(mean([10, 20, 30]), 20);
assert.strictEqual(movingAverage([100, 200, 300, 400], 3), 300);
assert.strictEqual(weightedForecast([100, 200, 300]), 100 * 0.2 + 200 * 0.3 + 300 * 0.5);

const r = analyse({
  history: [420, 455, 390, 510, 545, 500],
  currentStock: 260,
  leadTimeDays: 14,
  z: 1.65,
  orderCost: 3500,
  holdingCost: 180
});
assert.ok(r.reorderPoint > r.safetyStock, 'reorder point includes lead-time demand');
assert.ok(r.eoq > 0 && r.ordersPerYear > 0);
assert.ok(['STOCK OK', 'REORDER SOON', 'REORDER NOW'].includes(r.status));
assert.throws(() => analyse({ history: [], currentStock: 0, leadTimeDays: 1, z: 1.65, orderCost: 1, holdingCost: 1 }));

console.log('All inventory calculations pass.');
console.log('Sample reorder point:', Math.round(r.reorderPoint), 'EOQ:', Math.round(r.eoq), 'Status:', r.status);
