import readFile from "../utils/readFile";

async function parseData() {
  const v = await readFile("./day1/data.txt");
  return v.split("\n").map((line) => {
    const [str, num] = [line[0], line.slice(1)];
    return { orientation: str, n: parseInt(num) };
  });
}

async function p1() {
  const data = await parseData();
  let position = 50;
  let counter0 = 0;
  for (const instruction of data) {
    if (instruction.orientation === "L") {
      position -= instruction.n;
    } else {
      position += instruction.n;
    }
    position = (position + 100) % 100;
    if (position === 0) {
      counter0 += 1;
    }
    console.log(position);
  }
  console.log({ counter0 });
}
async function p2() {
  const data = await parseData();
  let position = 50;
  let counter0 = 0;
  for (const instruction of data) {
    let currentPosition = position;
    const falseTurns = instruction.n % 100;
    counter0 += Math.floor(instruction.n / 100);
    if (instruction.orientation === "L") {
      currentPosition -= falseTurns;
    } else {
      currentPosition += falseTurns;
    }

    if ((currentPosition + 100) % 100 === 0) {
      counter0 += 1;
    } else if (
      Math.floor(currentPosition / 100) !== Math.floor(position / 100) &&
      !((position + 100) % 100 === 0)
    ) {
      console.log("click");
      counter0 += 1;
    }
    position = currentPosition;
    console.log(position);
  }
  console.log({ counter0 });
}
p2();
