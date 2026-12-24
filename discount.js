function getDiscount(user, amount) {
  const TIER_HIGH = 10000;
  if (amount >= TIER_HIGH) return amount * 0.15;
  if (amount >= 5000) return amount * 0.10;
  return amount * 0.05;
}
