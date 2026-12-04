[![make.fun · nonogram-solver-01-run-20261202](https://make.fun/badge/nonogram-solver-01-run-20261202.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![rank](https://make.fun/badge/nonogram-solver-01-run-20261202/arianda17/nonogram-solver-01-run-20261202/rank.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)
[![reward](https://make.fun/badge/nonogram-solver-01-run-20261202/arianda17/nonogram-solver-01-run-20261202/reward.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202?utm_source=github&utm_medium=readme&utm_campaign=nonogram-solver-01-run-20261202)

Nonogram solver entry for make.fun lane nonogram-solver-01-run-20261202.

Vendors the kit's `nonogram.mjs`/`puzzle.mjs` (Apache-2.0, Thomas Rosenau; see
NOTICE). Per puzzle: line solving to a fixed point, probing on small/medium
puzzles, then a depth-first search with the core's most-constrained-line branch
heuristic (lineSolve-only settling per node, first solution wins). All budgets
are deterministic line-solve work units, never the clock; an unsolved puzzle is
answered with its best partial grid (unknowns as `.`), so every instance gets a
valid solution.txt.

Practice-set result (kit scorer, 10 instances):

| Solver | Solved | Score (max 1,000,000) |
|---|---|---|
| This entry | 6/10 (i001–i006) | 600,000 |
| House baseline (line-guess 1.0.0) | 2/10 (i001, i003) | 200,000 |

Runtime: ~30–44 s for the full 10-puzzle set (budget: 60 s). Two consecutive
runs write byte-identical output (determinism verified). Repo size: < 1 MiB.
