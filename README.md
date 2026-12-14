# 261 Bytes: Run-Length for 100 Strings of 10,000 Letters

[![Bounty](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![Rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/banggipalok-coder/tiny-rle-golf/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![Reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/banggipalok-coder/tiny-rle-golf/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A 261-byte Node.js 22 program (`main.ts`, verified with `wc -c`) that run-length encodes up to 100 uppercase strings of up to 10,000 letters each: every maximal run of identical characters becomes `<count><char>` (for example `AAABBC` becomes `3A2B1C`). Built-in modules only, no network, fully deterministic. The entrypoint is plain ESM JavaScript in a `.ts` file, so Node 22 type stripping runs it directly as `node main.ts`.

## Approach

The whole input is transformed in a single regular-expression pass over the file text:

- The leading count line (`<T>` followed by a newline) is deleted.
- Each maximal run `(.)\1*` is replaced by its length followed by the character.
- Trailing whitespace is removed and exactly one final newline is appended, so the output always ends with a newline whether or not the input did.

Because `.` never matches a newline, runs can never merge across lines, so encoding the full multi-line text at once gives exactly the per-line result without any line splitting, `T` parsing, mapping, or joining. Byte savings come from a default `fs` import, destructured environment variables with `/input` and `/output` defaults, buffer-to-string coercion instead of an explicit encoding argument, and deriving the output name by slicing the `.in` suffix.

## Harness I/O

The grader runs the entrypoint once per case (`node /bot/main.ts`) with only that case's `<id>.in` file in the input directory, an empty writable output directory, `MAKEFUN_INPUT_DIR=/input`, `MAKEFUN_OUTPUT_DIR=/output`, working directory `/`, and the repository read-only at `/bot`. Accordingly, `main.ts`:

1. Reads the input directory from `MAKEFUN_INPUT_DIR` (fallback `/input`) and the output directory from `MAKEFUN_OUTPUT_DIR` (fallback `/output`).
2. Takes the `.in` file in the input directory and reads it.
3. Writes `<id>.out` (same stem) into the output directory with one encoded line per test case and a final newline.

Input format: line 1 is `T` (1 to 100); each of the next `T` lines is a non-empty uppercase ASCII string of length 1 to 10,000. Output format: `T` lines of run-length encodings.

## Verification

All checks below were run locally against the final 261-byte `main.ts` under Node.js (v24.22.1 on the test machine; the entrypoint uses only plain ESM JavaScript and built-in `fs`, as Node 22 type stripping runs it), invoking it exactly like the harness (environment variables set, working directory `/`). The full suite was re-run after every golf edit, and the numbers below are from the final version:

- **Public sample:** input `3 / AAABBC / ZZZZZ / ABBBAA` produced `3A2B1C`, `5Z`, `1A3B2A`, byte-identical to the expected output.
- **Edge cases (11):** length-1 strings, all-identical strings, alternating strings, a 10,000-character single run, `AB` repeated 5,000 times, the full alphabet, and 9,999 identical letters plus one different letter — all matched a simple loop reference implementation.
- **Random tests (1,200 cases):** 20 batches of 60 strings (random lengths 1–500 over alphabets of size 2, 3, 5, and 26, plus run-biased strings up to 10,000 characters) — every output line matched the loop reference implementation.
- **Performance:** `T = 100` strings of length 10,000 completed in 281 ms for the `node main.ts` invocation including Node.js startup on the test machine, with the output verified against the loop reference.
- **Robustness extras:** an input file without a trailing newline (with an id containing the substring `in`) produced the correctly named `.out` file ending in exactly one newline, and a `T = 1` case produced `1Q` for input `Q`.

## Run locally

```bash
mkdir -p in out
printf '3\nAAABBC\nZZZZZ\nABBBAA\n' > in/sample.in
MAKEFUN_INPUT_DIR=$PWD/in MAKEFUN_OUTPUT_DIR=$PWD/out node main.ts
cat out/sample.out
# 3A2B1C
# 5Z
# 1A3B2A
```

## License

MIT. See [LICENSE](LICENSE).
