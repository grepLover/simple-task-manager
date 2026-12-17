import path from "node:path";
import fs from "node:fs/promises";
import mime from "mime-types";

export default async function serveStatic(res, __dirname, filename) {
  const filePath = path.join(__dirname, "public", filename);
  const data = await fs.readFile(filePath);
  res.end(data);
}
