import { log, readLogs } from "./logger.js";


setTimeout(() => {
  log("первое событие");
}, 2000);

let counter = 0;

const intervalId = setInterval(() => {
  counter++;
  log("интервал");

  if (counter === 3) {
    clearInterval(intervalId);
  }
}, 1000);

setTimeout(() => {
  const logs = readLogs();

  if (logs) {
    console.log("все логи");
    console.log(logs);
    console.log(" ");
  }
}, 6000);
