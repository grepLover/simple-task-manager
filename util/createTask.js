import { randomUUID } from "node:crypto";
import path from "node:path";
import fs from "node:fs/promises";
import { json } from "node:stream/consumers";

export default async function createTask(req, res, __dirname) {
  const dataFile = path.join(__dirname, "data", "task.json");

  const userData = await json(req);

  if (typeof userData.title !== "string" || !userData.title.trim()) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Invalid task title format" }));
    return;
  }

  const newTask = {
    id: randomUUID(),
    title: userData.title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const taskDataJson = await fs.readFile(dataFile, "utf8");
  const taskData = JSON.parse(taskDataJson);

  taskData.push(newTask);

  const newTaskData = JSON.stringify(taskData, null, 2);
  // Concurrency issue exist - Doesn't have a lock when it reads and modify task.json - TODO
  await fs.writeFile(dataFile, newTaskData);

  res.writeHead(201, { "Content-Type": "application/json" });
  res.write(JSON.stringify(newTask));
  res.end();
}
