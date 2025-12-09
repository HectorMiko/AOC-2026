import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day7/data.txt");
  return v.split("\n").map((line) => line.split(""));
}

async function p1() {
  const data = await parseData();
  let total = 0;
  let indexes = new Set([data[0].findIndex((s) => s === "S")]);
  for (let i = 1; i < data.length; i++) {
    for (const index of indexes) {
      if (data[i - 1][index] === "|" || data[i - 1][index] === "S") {
        if (data[i][index] === "^") {
          total++;
          indexes.delete(index);
          indexes.add(index + 1);
          indexes.add(index - 1);
          data[i][index + 1] = "|";
          data[i][index - 1] = "|";
        } else {
          data[i][index] = "|";
        }
      }
    }
  }
  console.log({ total });
}

type Index = { index: number; counter: number };

function addToIndexes(indexes: Index[], index: Index) {
  const existingIndex = indexes.find(
    (element) => element.index === index.index
  );
  if (existingIndex) {
    existingIndex.counter += index.counter;
  } else {
    indexes.push(index);
  }
}

async function p2() {
  const data = await parseData();
  let total = 0;
  let indexes: Index[] = [
    { counter: 1, index: data[0].findIndex((s) => s === "S") },
  ];
  for (let i = 1; i < data.length; i++) {
    const newIndexes: Index[] = [];
    for (const index of indexes) {
      if (
        data[i - 1][index.index] === "|" ||
        data[i - 1][index.index] === "S"
      ) {
        if (data[i][index.index] === "^") {
          addToIndexes(newIndexes, {
            counter: index.counter,
            index: index.index + 1,
          });
          data[i][index.index + 1] = "|";

          addToIndexes(newIndexes, {
            counter: index.counter,
            index: index.index - 1,
          });
          data[i][index.index - 1] = "|";
        } else {
          addToIndexes(newIndexes, {
            counter: index.counter,
            index: index.index,
          });
          data[i][index.index] = "|";
        }
      }
    }
    indexes = newIndexes;
  }
  for (const x of indexes) {
    total += x.counter;
  }
  console.log({ total });
}

p2();
