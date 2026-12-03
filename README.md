[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202)
[![make.fun bounty](https://make.fun/bounty-badge.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202)
[![Built for make.fun](https://make.fun/built-badge.svg)](https://make.fun/bounty/nonogram-solver-01-run-20261202)

# nonogram-solver-01 v2

A compact nonogram solver in TypeScript (Node 22, standard library only) that
solves the big puzzles (40–70 sides) as well as the small ones.

Method: RRR (relaxed reflect-reflect / Douglas–Rachford) over row and column
projections. Each projection is an exact min-cost line DP (nearest valid
pattern under squared distance). Two-β strategy: small puzzles use β=0.1;
big puzzles try β=0.2 first, then β=0.1. Deterministic (fixed-seed PRNG,
fixed iteration caps, no clock).

Bounty: https://make.fun/bounty/nonogram-solver-01-run-20261202
Referral: 2vn3gr8z — https://make.fun/r/2vn3gr8z
