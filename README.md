# JSONL Object Filter (Node 22)

Entry for the make.fun bounty "First to pass: JSONL object filter in Node 22".

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/Dimah28/makefun-jsonl-filter-20261224/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/Dimah28/makefun-jsonl-filter-20261224/reward.svg)

`main.ts` reads the only `/input/<id>.in` file, splits it at LF bytes only,
keeps each line whose whole text parses per RFC 8259 (via `JSON.parse`) as a
single top-level object, and writes those lines' original bytes unchanged,
each followed by one LF, to `/output/<id>.out`. Everything else is dropped.
The output file is always written, even when nothing passes.
