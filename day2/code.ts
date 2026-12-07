import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day2/data.txt");
  return v
    .trim()
    .split("\n")
    .map((line) => line);
}
/*
roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
  r, o, y, g, b, v
r 6, 1, 2, 3, 4, 5
o 5, 6, 1, 2, 3, 4
y 4, 5, 6, 1, 2, 3
g 3, 4, 5, 6, 1, 2
b 2, 3, 4, 5, 6, 1
v 1, 2, 3, 4, 5, 6


]
*/

const indexMap: Record<string, number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const values = [
  [6, 1, 2, 3, 4, 5],
  [5, 6, 1, 2, 3, 4],
  [4, 5, 6, 1, 2, 3],
  [3, 4, 5, 6, 1, 2],
  [2, 3, 4, 5, 6, 1],
  [1, 2, 3, 4, 5, 6],
];

function computeLine(line: string) {
  let total = 0;
  let currentLetter = "r";
  for (const letter of line) {
    const stepValue = values[indexMap[currentLetter]][indexMap[letter]];
    // console.log({ stepValue });
    total += stepValue;
    currentLetter = letter;
  }
  return total;
}

async function p1() {
  const data = await parseData();
  console.log({ data });

  for (const line of data) {
    const total = computeLine(line);
    console.log(total);
  }
}

const orderingMap: Record<string, number> = {
  r: 1,
  v: 2,
  b: 3,
  g: 4,
  y: 5,
  o: 6,
};

function reorderLine(line: string): string {
  return line
    .split("")
    .toSorted((a, b) => orderingMap[a] - orderingMap[b])
    .join("");
}

async function p2() {
  const data = await parseData();
  console.log({ data });

  for (const line of data) {
    const reorderedLine = reorderLine(line);
    const total = computeLine(line);
    const totalReordered = computeLine(reorderedLine);
    console.log({ line, reorderedLine, total, totalReordered });
  }
}

p1();
p2();
