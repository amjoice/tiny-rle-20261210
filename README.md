# Tiny RLE: Shortest Node 22 Run-Length Encoder

![Tiny RLE](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)
![Rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/amjoice/tiny-rle-20261210/rank.svg)
![Reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/amjoice/tiny-rle-20261210/reward.svg)

Run-length encoder for the make.fun bounty
[Tiny RLE: Shortest Node 22 Run-Length Encoder Wins](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e).

`main.ts` reads the single test file in `/input`, skips the leading count
line, encodes each maximal run of identical uppercase letters as its length
followed by the letter (for example `AAABBC` becomes `3A2B1C`), and writes
the result to `/output/<id>.out`.

Run it with Node.js 22: `node main.ts`.
