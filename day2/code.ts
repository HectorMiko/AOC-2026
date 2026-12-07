import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day2/test.txt");
  return v
    .trim()
    .split("\n")
    .map((line) => line.split(""));
}

async function p1() {
  const data = await parseData();
  console.log({ data });
}

p1();
