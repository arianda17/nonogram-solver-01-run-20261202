// nonogram-solver-01 entry: deterministic nonogram solver (Node 22, TS/JS only).
// Per puzzle: lineSolve to a fixed point, probing (effective on small/medium
// puzzles only), then depth-first search with the vendored core's
// most-constrained-line branch heuristic and lineSolve-only settling at each node.
// Every budget is counted in line-solve work units, never the clock, so two runs
// write the same bytes. An unsolved puzzle is answered with its best partial grid
// (unknowns as '.'), so every instance gets a valid solution.txt.
// Vendored core: nonogram.mjs (make.fun's solver, Apache-2.0) and puzzle.mjs
// (puzzle IO); see NOTICE for attribution.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gridText, readPuzzle } from './puzzle.mjs';
import { lineSolve, probe, search } from './nonogram.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Deterministic work budgets (line solves), scaled by puzzle area. Small puzzles
// are cheap and banked first; probing is only worthwhile on them; the big 60-70
// puzzles get a modest search budget so they fail fast to a valid partial grid.
function probeBudgetFor(area) {
  return area <= 2500 ? 200000 : 0;
}
function searchBudgetFor(area) {
  if (area <= 600) return 100000;
  if (area <= 2500) return 50000;
  return 80000;
}

function writeOutput(id, puzzle, grid) {
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), gridText(puzzle, grid));
}

function solve(puzzle) {
  const grid = new Int8Array(puzzle.width * puzzle.height);

  const first = lineSolve(puzzle, grid, 2000000);
  if (first.status === 'solved') return grid;

  const area = puzzle.width * puzzle.height;
  const probeBudget = probeBudgetFor(area);
  if (first.status === 'stuck' && probeBudget > 0) {
    const probed = probe(puzzle, grid, probeBudget);
    if (probed.status === 'solved') return grid;
  }

  const searchBudget = searchBudgetFor(area);
  if (searchBudget > 0) {
    const found = search(puzzle, {
      limit: 1,
      budget: searchBudget,
      probing: false,
      start: grid,
    });
    if (found.solutions.length > 0) return found.solutions[0];
  }
  return grid; // best partial grid (unknowns become '.'), always valid format
}

const infos = [];
for (const id of readdirSync(I).sort()) {
  let puzzle;
  try {
    puzzle = readPuzzle(readFileSync(join(I, id, 'puzzle.txt'), 'utf8'));
  } catch {
    continue;
  }
  infos.push({ id, puzzle, size: puzzle.width * puzzle.height });
}
// Smallest first: easy solves are banked before the big puzzles run.
infos.sort((a, b) => a.size - b.size || (a.id < b.id ? -1 : 1));

for (const { id, puzzle } of infos) {
  const grid = solve(puzzle);
  writeOutput(id, puzzle, grid);
}
