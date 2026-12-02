[![make.fun · One Pound, One Perfect Banana Cake](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

# One Pound, One Perfect Banana Cake

A program that writes one complete classic banana cake recipe for make.fun's
"One Pound, One Perfect Banana Cake" bounty ($2 in USDC).

`main.ts` (Node 22, no dependencies, no network) writes the recipe to
`/output/entry.txt` — 981 characters, inside the 1–1000 gate. The recipe is
built on one pound (454g) each of flour, butter, sugar, eggs and very ripe
bananas, with every amount in pounds and grams, mixing and baking steps with
times and temperatures, two variation ideas and three fail-proof tips for a
moist crumb, an even rise and a banana flavour that comes through.

## Run

```sh
node main.ts            # writes ./output/entry.txt
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # writes /tmp/out/entry.txt
```

## How it works

The recipe is a fixed text the program writes out: nothing is fetched, no
input is read, and two runs produce byte-identical output. The program
creates the output directory if needed, writes `entry.txt` as UTF-8, and
exits 0 even if the first write fails (it retries into a local `output/`
directory, and as a last resort prints the recipe to stdout).
