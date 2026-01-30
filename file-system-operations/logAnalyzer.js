const fs = require("fs");
const readline = require("readline");

const file = process.argv[2];
let errorCount = 0;
let warningCount = 0;
let totalLines = 0;

const rl = readline.createInterface({
  input: fs.createReadStream(file),
  crlfDelay: Infinity
});

rl.on("line", line => {
  totalLines++;
  if (line.includes("ERROR")) errorCount++;
  if (line.includes("WARN")) warningCount++;
});

rl.on("close", () => {
  console.log("Total Lines:", totalLines);
  console.log("Errors:", errorCount);
  console.log("Warnings:", warningCount);
});
