import readFile from "../utils/readFile";

import * as readline from "readline";

export function input(promptText: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(promptText, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

async function parseData() {
  const v = await readFile("./day4/data.txt");
  return v.split("\n").map((line) => line.split(""));
}

function getIndex(data: string[][], i: number, j: number) {
  if (data[i] && data[i][j]) {
    return data[i][j];
  }
  return undefined;
}

async function p1() {
  const data = await parseData();
  let counter = 0;
  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[i].length; j++) {
      const node = data[i][j];
      if (node === "@") {
        const neighbors = [
          getIndex(data, i - 1, j + 1),
          getIndex(data, i - 1, j),
          getIndex(data, i - 1, j - 1),
          getIndex(data, i, j - 1),
          getIndex(data, i, j + 1),
          getIndex(data, i + 1, j + 1),
          getIndex(data, i + 1, j),
          getIndex(data, i + 1, j - 1),
        ];
        if (neighbors.filter((n) => n === "@" || n === "x").length < 4) {
          counter++;
          data[i][j] = "x";
        }
      }
    }
  }
  console.log(data.map((line) => line.join("")).join("\n"));
  console.log({ data, counter });
}
async function p2() {
  const data = await parseData();
  let step = 0;
  let counter = 0;
  let canMakeNewStep = true;
  while (canMakeNewStep) {
    await input("next: ");
    step += 1;
    canMakeNewStep = false;
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data[i].length; j++) {
        const node = data[i][j];
        if (node === "@") {
          const neighbors = [
            getIndex(data, i - 1, j + 1),
            getIndex(data, i - 1, j),
            getIndex(data, i - 1, j - 1),
            getIndex(data, i, j - 1),
            getIndex(data, i, j + 1),
            getIndex(data, i + 1, j + 1),
            getIndex(data, i + 1, j),
            getIndex(data, i + 1, j - 1),
          ];
          if (neighbors.filter((n) => n === "@" || n === "x").length < 4) {
            data[i][j] = "x";
            counter++;
          }
        }
      }
    }
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data[i].length; j++) {
        if (data[i][j] === "x") {
          data[i][j] = ".";
          canMakeNewStep = true;
        }
      }
    }
    console.log(data.map((line) => line.join("")).join("\n"));
  }

  console.log({ step, counter });
}

p2();
