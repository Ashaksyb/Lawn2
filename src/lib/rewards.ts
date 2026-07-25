/**
 * Rewards system logic.
 *
 * Business rules (from the handoff spec):
 *  - Applies to ANY account regardless of plan type, including one-time bookings.
 *  - Each *completed* service increments the account's service count.
 *  - On every 4th completed service, auto-apply a 10% discount.
 *  - Tracking rolls forward and re-triggers on every subsequent 4th service
 *    (i.e. services 4, 8, 12, ...).
 *  - No manual promo codes.
 *
 * The canonical source of truth is the database trigger in supabase/schema.sql,
 * which mirrors this logic server-side. These helpers drive the UI and keep the
 * two definitions in one readable place.
 */

export const REWARD_INTERVAL = 4
export const REWARD_DISCOUNT = 0.1 // 10%

/** True when the given completed-service count earns a reward. */
export function earnsReward(serviceCount: number): boolean {
  return serviceCount > 0 && serviceCount % REWARD_INTERVAL === 0
}

/** Completed services remaining until the next reward. */
export function servicesUntilReward(serviceCount: number): number {
  const remainder = serviceCount % REWARD_INTERVAL
  return remainder === 0 ? REWARD_INTERVAL : REWARD_INTERVAL - remainder
}

/** How many 10% rewards have been earned so far. */
export function rewardsEarned(serviceCount: number): number {
  return Math.floor(serviceCount / REWARD_INTERVAL)
}

/** Apply the reward discount to a price if this service is a reward service. */
export function priceAfterReward(basePrice: number, serviceCount: number): number {
  return earnsReward(serviceCount)
    ? Math.round(basePrice * (1 - REWARD_DISCOUNT) * 100) / 100
    : basePrice
}

/** Progress toward the next reward as a 0–1 fraction, for progress bars. */
export function rewardProgress(serviceCount: number): number {
  const inCycle = serviceCount % REWARD_INTERVAL
  return inCycle === 0 && serviceCount > 0 ? 1 : inCycle / REWARD_INTERVAL
}
