import readFile from "../utils/readFile";

type Range = { start: number; end: number };

async function parseData() {
  const v = await readFile("./day6/test.txt");

  const [line1String, line2String, line3String, line4String, operationLine] =
    v.split("\n");

  return {
    operation: operationLine.split(" ").filter((s) => s !== ""),
    line1: line1String
      .split(" ")
      .filter((s) => s !== "")
      .map((s) => parseInt(s)),
    line2: line2String
      .split(" ")
      .filter((s) => s !== "")
      .map((s) => parseInt(s)),
    line3: line3String
      .split(" ")
      .filter((s) => s !== "")
      .map((s) => parseInt(s)),
    line4: line4String
      .split(" ")
      .filter((s) => s !== "")
      .map((s) => parseInt(s)),
  };
}

async function p1() {
  const { line1, line2, line3, line4, operation } = await parseData();
  let total = 0;
  for (let i = 0; i < line1.length; i++) {
    if (operation[i] === "*") {
      total += line1[i] * line2[i] * line3[i] * line4[i];
    } else {
      total += line1[i] + line2[i] + line3[i] + line4[i];
    }
  }

  console.log({ total });
}

async function parseDataP2() {
  const v = await readFile("./day6/data.txt");

  const data = v.split("\n");
  const operations: { numbers: number[]; operator: "*" | "+" }[] = [];
  for (let j = 0; j < data[0].length; j++) {
    let buffer = "";
    for (let i = 0; i < data.length - 1; i++) {
      buffer = buffer + data[i][j];
    }
    if (buffer.trim().length == 0) {
      continue;
    }
    const operator = data[data.length - 1][j];
    if (operator === "*" || operator === "+") {
      operations.push({ numbers: [parseInt(buffer)], operator });
    } else {
      operations[operations.length - 1].numbers.push(parseInt(buffer));
    }
  }
  return operations;
}

async function p2() {
  const data = await parseDataP2();
  let total = 0;
  for (const element of data) {
    let v;
    if (element.operator === "*") {
      v = 1;
      for (const n of element.numbers) {
        v *= n;
      }
    } else {
      v = 0;
      for (const n of element.numbers) {
        v += n;
      }
    }
    total += v;
  }
  console.log({ data, total });
}

p2();
