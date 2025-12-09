import readFile from "../utils/readFile";

type Range = { start: number; end: number };

async function parseData() {
  const v = await readFile("./day5/data.txt");

  const [ranges, items] = v.split("\n\n");

  return {
    ranges: ranges.split("\n").map((line) => {
      const [start, end] = line.split("-").map((i) => parseInt(i));
      return { start, end };
    }),
    items: items.split("\n").map((i) => parseInt(i)),
  };
}

function isValid(ranges: Range[], item: number) {
  for (const range of ranges) {
    if (range.start <= item && item <= range.end) {
      return true;
    }
  }
  return false;
}

async function p1() {
  const { items, ranges } = await parseData();
  let counter = 0;

  for (const item of items) {
    if (isValid(ranges, item)) {
      counter++;
    }
  }

  console.log({ counter });
}

function mergeRanges(range1: Range, range2: Range): Range | null {
  if (
    isValid([range1], range2.start) ||
    isValid([range1], range2.end) ||
    isValid([range2], range1.start) ||
    isValid([range2], range1.end)
  ) {
    return {
      start: Math.min(range1.start, range2.start),
      end: Math.max(range1.end, range2.end),
    };
  }
  return null;
}

function simplifyRanges(ranges: (Range | null)[]) {
  for (let i = 0; i < ranges.length; i++) {
    for (let j = i + 1; j < ranges.length; j++) {
      const rangeI = ranges[i];
      const rangeJ = ranges[j];
      if (rangeI && rangeJ) {
        const mergedRange = mergeRanges(rangeI, rangeJ);
        if (mergedRange) {
          ranges[i] = mergedRange;
          ranges[j] = null;
        }
      }
    }
  }
  return ranges.filter((r) => r !== null);
}

async function p2() {
  let { ranges } = await parseData();
  let mergedRanges = ranges;
  do {
    ranges = mergedRanges;
    mergedRanges = simplifyRanges(ranges);
  } while (mergedRanges.length !== ranges.length);

  let counter = 0;
  for (const distinctRange of ranges) {
    counter += distinctRange.end - distinctRange.start + 1;
  }

  console.log({ ranges, counter });
}

p2();
