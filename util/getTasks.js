import fs from "node:fs/promises";
import path from "node:path";

export default async function getTasks(res, __dirname) {
  const taskDataFile = path.join(__dirname, "data", "task.json");

  const taskDataJson = await fs.readFile(taskDataFile, "utf8");
  const taskData = JSON.parse(taskDataJson);

  taskData.sort((a, b) => {
    return new Date(a.createdAt) - new Date(b.createdAt);
  });

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(taskData));
  res.end();
}
