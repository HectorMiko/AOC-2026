import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day1/data.txt");
  return v
    .trim()
    .split("\n")
    .map((line) => parseInt(line));
}

async function p1() {
  const data = await parseData();
  console.log({ data });
  const map = new Map<number, number>();
  for (const id of data) {
    if (map.has(id)) {
      map.set(id, map.get(id)! + 1);
    } else {
      map.set(id, 1);
    }
  }
  const list = [...map.entries()];
  list.sort((a, b) => (a[1] < b[1] ? 1 : -1));

  console.log(list.slice(0, 3));

  let totalP1 = 1;
  for (const item of list.slice(0, 3)) {
    totalP1 *= item[0];
  }
  console.log(totalP1);

  console.log(list.slice(list.length - 5, list.length));

  let totalP2 = 1;
  for (const item of list.slice(list.length - 3, list.length)) {
    totalP2 *= item[0];
  }
  console.log(totalP2);
}

p1();
