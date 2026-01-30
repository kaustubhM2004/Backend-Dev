const fs = require("fs");
const path = require("path");

const dir1 = process.argv[2];
const dir2 = process.argv[3];

function sync(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest);

  const files = fs.readdirSync(src);

  files.forEach(file => {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);

    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      sync(srcPath, destPath);
    } else {
      if (!fs.existsSync(destPath)) {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  });
}

try {
  sync(dir1, dir2);
  sync(dir2, dir1);
  console.log("Sync Complete");
} catch (e) {
  console.log("Error");
}
