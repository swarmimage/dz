import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logFilePath = path.join(__dirname, "logs.txt");
export function log(message) {
  const timestamp = new Date().toISOString();
  const line = `${timestamp} - ${message}\n`;

  try {
    fs.appendFileSync(logFilePath, line, "utf8");
  } catch (error) {
    console.error("Ошибка записи лога:", error.message);
  }
}

export function readLogs() {
  try {
    return fs.readFileSync(logFilePath, "utf8");
  } catch (error) {
    console.error("Ошибка чтения логов:", error.message);
    return null;
  }
}
