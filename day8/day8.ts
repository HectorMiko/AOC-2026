import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day8/data.txt");
  return v.split("\n").map((line) => {
    const [x, y, z] = line.split(",");
    return { x: parseInt(x), y: parseInt(y), z: parseInt(z) };
  });
}

type Box = { x: number; y: number; z: number };

function computeDistance(b1: Box, b2: Box) {
  return Math.sqrt(
    Math.pow(b1.x - b2.x, 2) +
      Math.pow(b1.y - b2.y, 2) +
      Math.pow(b1.z - b2.z, 2)
  );
}

type Data = { i1: number; i2: number; dist: number; b1: Box; b2: Box };

function appendToBoxes(boxes: Set<Box>[], d: Data) {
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
      const dist = computeDistance(b1, b2);
      distArray.push({ i1: i, i2: j, dist, b1, b2 });
      return dist;
    })
  );
  distArray.sort((d1, d2) => (d1.dist - d2.dist < 0 ? -1 : 1));

  let boxes: Set<Box>[] = data.map((box) => new Set([box]));
  for (let i = 0; i < 1000; i++) {
    const distobj = distArray[0];
    distArray = distArray.slice(1);
    boxes = appendToBoxes(boxes, distobj);
    let totalBoxes = 0;
    for (const boxSet of boxes) {
      totalBoxes += boxSet.size;
    }
  }

  let total = 1;
  const sizes = boxes
    .map((boxSet) => boxSet.size)
    .sort((a, b) => (a < b ? 1 : -1));

  for (const n of sizes.slice(0, 3)) {
    total *= n;
  }
  console.log({ total });
}

async function p2() {
  const data = await parseData();
  let distArray: Data[] = [];
  data.map((b1, i) =>
    data.map((b2, j) => {
      if (i >= j) {
        return;
      }
      const dist = computeDistance(b1, b2);
      distArray.push({ i1: i, i2: j, dist, b1, b2 });
      return dist;
    })
  );

  distArray.sort((d1, d2) => (d1.dist - d2.dist < 0 ? -1 : 1));

  let boxes: Set<Box>[] = data.map((box) => new Set([box]));
  let distobj: Data;
  while (boxes.length !== 1) {
    distobj = distArray[0];
    distArray = distArray.slice(1);
    console.log(distArray.length);
    console.log(boxes.length);
    boxes = appendToBoxes(boxes, distobj);
    let totalBoxes = 0;
    for (const boxSet of boxes) {
      totalBoxes += boxSet.size;
    }
  }

  console.log(distobj!.b1.x * distobj!.b2.x);

  // let total = 1;
  // const sizes = boxes
  //   .map((boxSet) => boxSet.size)
  //   .sort((a, b) => (a < b ? 1 : -1));

  // for (const n of sizes.slice(0, 3)) {
  //   total *= n;
  // }
  // console.log({ total });
}

p2();
