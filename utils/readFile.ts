import fs from "node:fs";

export default async function readFile(file: string) {
  const data = await fs.promises.readFile(file, "utf8");
  return data;
}
