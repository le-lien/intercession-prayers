const fs = require("fs");
const path = require("path");

function topicLabel(file) {
  return file.replace(/\.txt$/i, "").replace(/^\d+[\s_.-]*/, "");
}

function orderValue(file) {
  const match = file.match(/^(\d+)/);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

function readPrayers(folder = __dirname) {
  return fs
    .readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".txt"))
    .sort((a, b) => {
      const orderDiff = orderValue(a.name) - orderValue(b.name);
      return orderDiff || a.name.localeCompare(b.name, undefined, { numeric: true });
    })
    .map((entry) => {
      const filePath = path.join(folder, entry.name);
      return {
        file: entry.name,
        label: topicLabel(entry.name),
        text: fs.readFileSync(filePath, "utf8").trim()
      };
    });
}

module.exports = { readPrayers };
