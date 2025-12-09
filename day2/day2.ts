import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day2/data.txt");
  return v.split(",").map((line) => {
    const [strStart, strEnd] = line.split("-");
    return { start: parseInt(strStart), end: parseInt(strEnd) };
  });
}

async function p1() {
  const data = await parseData();
  let counter = 0;
  for (const line of data) {
    for (
      let currentNumber = line.start;
      currentNumber <= line.end;
      currentNumber++
    ) {
      const stringNumber = `${currentNumber}`;
      if (
        stringNumber.slice(0, stringNumber.length / 2) ===
        stringNumber.slice(stringNumber.length / 2, stringNumber.length)
      ) {
        counter += currentNumber;
      }
    }
  }

  console.log({ data, counter });
}

function checkIfDuplicatePattern(n: number) {
  const stringNumber = `${n}`;
  for (let d = 2; d <= stringNumber.length; d++) {
    if (Math.floor(stringNumber.length / d) === stringNumber.length / d) {
      if (
        stringNumber.slice(0, stringNumber.length / d).repeat(d) ===
        stringNumber
      ) {
        return true;
      }
    }
  }
  return false;
}

async function p2() {
  const data = await parseData();
  let counter = 0;
  for (const line of data) {
    for (
      let currentNumber = line.start;
      currentNumber <= line.end;
      currentNumber++
    ) {
      if (checkIfDuplicatePattern(currentNumber)) {
        counter += currentNumber;
      }
    }
  }

  console.log({ data, counter });
}

p1();
p2();
