const TIER_HIGH = 10000;
const TIER_MID = 5000;

function getDiscount(user, amount) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid amount');
  }

  if (amount >= TIER_HIGH) return amount * 0.15;
  if (amount >= TIER_MID) return amount * 0.10;
  return amount * 0.05;
}

module.exports = { getDiscount };
// Проверка синтаксиса выполняется в CI.
