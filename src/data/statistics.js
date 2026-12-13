// Normalized statistics contract for a future approved data-provider adapter.
// Store patch, region, rank, queue, sample size and retrieval timestamp per result.
export const EMPTY_STATS = {
  status: "not-connected", provider: null, patch: null, region: null, rankBand: null,
  queue: "ranked_solo_duo", role: "top", sampleSize: 0, generatedAt: null,
  period: { from: null, to: null }, matchups: {}
};
export function isStatisticallyUsable(entry, minimumGames = 100) {
  return Boolean(entry && entry.sampleSize >= minimumGames && entry.patch && entry.region && entry.rankBand && entry.winRate != null);
}
