const os = require("os");
const fs = require("fs");

setInterval(() => {
  const log = `
Time: ${new Date().toLocaleString()}
CPU: ${os.cpus()[0].model}
Memory: ${(os.totalmem() / 1024 / 1024).toFixed(2)} MB
Platform: ${os.platform()}
-----------------------
`;

  fs.appendFile("system.log", log, (err) => {
    if (err) console.error("Error logging system info:", err);
  });
}, 5000);
