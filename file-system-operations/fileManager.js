const fs = require("fs");
const path = require("path");

const args = process.argv.slice(2);
const cmd = args[0];

if (cmd === "read") {
  fs.readFile(args[1], "utf-8", (err, data) => {
    if (err) console.log("Error");
    else console.log(data);
  });
}

if (cmd === "write") {
  fs.writeFile(args[1], args[2], err => {
    if (err) console.log("Error");
    else console.log("Written");
  });
}

if (cmd === "copy") {
  fs.copyFile(args[1], args[2], err => {
    if (err) console.log("Error");
    else console.log("Copied");
  });
}

if (cmd === "delete") {
  fs.unlink(args[1], err => {
    if (err) console.log("Error");
    else console.log("Deleted");
  });
}

if (cmd === "list") {
  fs.readdir(args[1], (err, files) => {
    if (err) console.log("Error");
    else files.forEach(f => console.log(f));
  });
}
