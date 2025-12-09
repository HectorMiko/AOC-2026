import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day9/data.txt");
  return v.split("\n").map((line) => {
    const [x, y] = line.split(",");
    return { x: parseInt(x), y: parseInt(y) };
  });
}

type Coord = { x: number; y: number };

function computeArea(b1: Coord, b2: Coord) {
  return (Math.abs(b1.x - b2.x) + 1) * (Math.abs(b1.y - b2.y) + 1);
}

type Data = { i1: number; i2: number; area: number; b1: Coord; b2: Coord };

function appendToBoxes(boxes: Set<Coord>[], d: Data) {
  // 1. find the set of boxes 1
  const index1 = boxes.findIndex((set) => set.has(d.b1));
  // 2. find the set of boxes 2
  const index2 = boxes.findIndex((set) => set.has(d.b2));

  const mergedSet = new Set([...boxes[index1], ...boxes[index2]]);
  boxes.push(mergedSet);
  return boxes.filter((_, i) => i !== index1 && i !== index2);
}

async function p1() {
  const data = await parseData();
  let distArray: Data[] = [];
  data.map((b1, i) =>
    data.map((b2, j) => {
      if (i >= j) {
        return;
      }
      const area = computeArea(b1, b2);
      distArray.push({ i1: i, i2: j, area, b1, b2 });
      return area;
    })
  );
  distArray.sort((d1, d2) => (d1.area - d2.area < 0 ? 1 : -1));

  console.log(distArray.map((e) => e.area));
}

p1();
