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

async function p1() {
  const data = await parseData();
  let distArray: Data[] = [];
  data.forEach((b1, i) =>
    data.forEach((b2, j) => {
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

type VerticeY = {
  index: number;
  y1: number;
  isY1Leaving: boolean;
  y2: number;
  isY2Leaving: boolean;
  x: number;
};
type VerticeX = {
  index: number;
  x1: number;
  isX1Leaving: boolean;
  x2: number;
  isX2Leaving: boolean;
  y: number;
};
function createXVertices(data: Coord[]): VerticeX[] {
  const vertices: Omit<VerticeX, "isX1Leaving" | "isX2Leaving">[] = [];
  let index = 0;
  for (let i = 0; i < data.length; i++) {
    if (data.at(i)!.x !== data.at(i - 1)!.x) {
      if (data.at(i)!.x < data.at(i - 1)!.x) {
        vertices.push({
          index,
          x1: data.at(i)!.x,
          x2: data.at(i - 1)!.x,
          y: data.at(i)!.y,
        });
      } else {
        vertices.push({
          index,
          x1: data.at(i - 1)!.x,
          x2: data.at(i)!.x,
          y: data.at(i)!.y,
        });
      }
      index++;
    }
  }
  return vertices.map((vertice) => {
    const previousVertice =
      vertices.at(vertice.index - 1)!.x1 === vertice.x1
        ? vertices.at(vertice.index - 1)!
        : vertices.at((vertice.index + 1) % vertices.length)!;

    const neytVertice =
      vertices.at(vertice.index - 1)!.x2 === vertice.x2
        ? vertices.at(vertice.index - 1)!
        : vertices.at((vertice.index + 1) % vertices.length)!;

    const isX1Leaving = vertice.x1 < previousVertice.x2;
    const isX2Leaving = vertice.x2 > neytVertice.x1;

    return { ...vertice, isX2Leaving, isX1Leaving };
  });
}
function createYVertices(data: Coord[]): VerticeY[] {
  const vertices: Omit<VerticeY, "isY1Leaving" | "isY2Leaving">[] = [];
  let index = 0;
  for (let i = 0; i < data.length; i++) {
    if (data.at(i)!.y !== data.at(i - 1)!.y) {
      if (data.at(i)!.y < data.at(i - 1)!.y) {
        vertices.push({
          index,
          y1: data.at(i)!.y,
          y2: data.at(i - 1)!.y,
          x: data.at(i)!.x,
        });
      } else {
        vertices.push({
          index,
          y1: data.at(i - 1)!.y,
          y2: data.at(i)!.y,
          x: data.at(i)!.x,
        });
      }
      index++;
    }
  }
  return vertices.map((vertice) => {
    const previousVertice =
      vertices.at(vertice.index - 1)!.y1 === vertice.y1
        ? vertices.at(vertice.index - 1)!
        : vertices.at((vertice.index + 1) % vertices.length)!;

    const nextVertice =
      vertices.at(vertice.index - 1)!.y2 === vertice.y2
        ? vertices.at(vertice.index - 1)!
        : vertices.at((vertice.index + 1) % vertices.length)!;

    const isY1Leaving = vertice.y1 < previousVertice.y2;
    const isY2Leaving = vertice.y2 > nextVertice.y1;

    return { ...vertice, isY2Leaving, isY1Leaving };
  });
}

function isInside(c: Coord, vertices: VerticeY[]) {
  let crossing = 0;
  let hasBeenBufferized = false;
  for (let i = 0; i < vertices.length; i++) {
    const vertice = vertices[i];
    if (vertice.x > c.x) {
      if (c.y > vertice.y1 && c.y < vertice.y2) {
        crossing++;
      }
      if (
        (c.y === vertice.y1 && vertice.isY1Leaving) ||
        (c.y === vertice.y2 && vertice.isY2Leaving)
      ) {
        if (hasBeenBufferized) {
          hasBeenBufferized = false;
        } else {
          hasBeenBufferized = true;
          crossing++;
        }
      }
    }
  }
  return crossing % 2 === 1;
}

function isValid(
  data: Coord[],
  c1: Coord,
  c2: Coord,
  verticesY: VerticeY[],
  verticesX: VerticeX[]
) {
  const minx = Math.min(c1.x, c2.x);
  const maxx = Math.max(c1.x, c2.x);
  const miny = Math.min(c1.y, c2.y);
  const maxy = Math.max(c1.y, c2.y);
  // check if summit inside
  for (const coord of data) {
    if (coord.x > minx && coord.x < maxx && coord.y > miny && coord.y < maxy) {
      return false;
    }
  }

  const coordsThatShouldBeInside: Coord[] = [
    { x: Math.min(c1.x, c2.x) + 1, y: Math.min(c1.y, c2.y) + 1 }, // topleft corner
    { x: Math.max(c1.x, c2.x) - 1, y: Math.min(c1.y, c2.y) + 1 }, // top right corner
    { x: Math.min(c1.x, c2.x) + 1, y: Math.max(c1.y, c2.y) - 1 }, // bottom left corner
    { x: Math.max(c1.x, c2.x) - 1, y: Math.max(c1.y, c2.y) - 1 }, // bottom right corner
  ];

  for (const coord of coordsThatShouldBeInside) {
    if (!isInside(coord, verticesY)) {
      return false;
    }
  }

  //todo check if vertical vertice inside (y changing)
  /** For all vertical vertice
   * 1. check if  Min(b.x) < v.x < Max(b.x)
   * 2. check if  verticeY.y1 < minx  &&  maxx < verticeY.y2
   */
  for (const verticeY of verticesY) {
    if (
      minx < verticeY.x &&
      verticeY.x < maxx &&
      verticeY.y1 <= miny &&
      maxy <= verticeY.y2
    ) {
      return false;
    }
  }

  //todo check if horizontal vertice inside (x changing)
  /**
   * For all horizontal vertice
   * 1. check if  miny < verticeX.y < maxy
   * 2. check if  verticeX.x1 < miny && maxy < verticeX.x2
   */

  for (const verticeX of verticesX) {
    if (
      miny < verticeX.y &&
      verticeX.y < maxy &&
      verticeX.x1 <= minx &&
      maxx <= verticeX.x2
    ) {
      return false;
    }
  }

  return true;
}

async function p2() {
  const data = await parseData();
  const verticesY = createYVertices(data);
  const verticesX = createXVertices(data);
  let distArray: Data[] = [];
  data.forEach((b1, i) =>
    data.forEach((b2, j) => {
      if (i >= j) {
        return;
      }
      const valid = isValid(data, b1, b2, verticesY, verticesX);
      if (valid) {
        const area = computeArea(b1, b2);
        distArray.push({ i1: i, i2: j, area, b1, b2 });
      }
    })
  );
  distArray.sort((d1, d2) => (d1.area - d2.area < 0 ? 1 : -1));

  console.log("==============");

  console.log(distArray.at(0));
  const isVal = isValid(
    data,
    distArray.at(0)!.b1,
    distArray.at(0)!.b2,
    verticesY,
    verticesX
  );
  console.log({ isVal });
}

// 4629504600 => your answer is too high
// 2700464020 => your answer is too high
// 1574684850 => YOUR ANSER IS THE GOOOOOOD ANSWER
// 579421908 => your answer is too low
//  => your answer is too high

p2();
