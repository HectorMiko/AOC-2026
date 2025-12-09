import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day3/data.txt");
  return v.split("\n").map((line) => {
    return line.split("").map((s) => parseInt(s));
  });
}

async function p1() {
  const data = await parseData();
  let total = 0;
  for (const line of data) {
    let [max1, max2] = [0, 0];
    for (let i = 0; i < line.length; i++) {
      if (line[i] > max1 && i !== line.length - 1) {
        max1 = line[i];
        max2 = 0;
      } else if (line[i] > max2) {
        max2 = line[i];
      }
    }
    const max = max1 * 10 + max2;
    console.log({ max });
    total += max;
  }

  console.log({ data, total });
}

async function p2() {
  const data = await parseData();
  let total = 0;
  for (const line of data) {
    const digits: number[] = [];
    for (let i = 0; i < 12; i++) {
      const line1 = line.slice(0, line.length - (11 - i));
      const maxAvailable = Math.max(...line1);
      const index = line.findIndex((n) => n === maxAvailable);
      line.splice(0, index + 1);
      digits.push(maxAvailable);
    }
    total += Number(digits.join(""));
  }

  console.log({ data, total });
}

p2();
