# Matchup data

- `champions.js` downloads the full champion catalog and Korean labels from Riot Data Dragon. It is a catalog, not a list of top-lane picks.
- `matchups.js` contains individually reviewed tactical guides. Missing data must remain explicitly unreviewed; do not guess matchup win rates or counters.
- `statistics.js` defines the normalized contract for a future data-provider integration. Any displayed statistical result should include patch, region, rank band, queue, role, sample size, and retrieval time.

A champion roster and a top-lane roster are different concepts. Top-lane role classification must come from role-specific match data, not from Data Dragon's broad champion roster.
