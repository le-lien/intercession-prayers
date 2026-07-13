const fs = require("fs");
const path = require("path");
const { readPrayers } = require("./prayer-data");

const indexPath = path.join(__dirname, "index.html");
const startMarker = "    // PRAYER_DATA_START";
const endMarker = "    // PRAYER_DATA_END";

const html = fs.readFileSync(indexPath, "utf8");
const start = html.indexOf(startMarker);
const end = html.indexOf(endMarker);

if (start === -1 || end === -1 || end <= start) {
  throw new Error("Could not find the prayer data markers in index.html.");
}

const prayers = readPrayers(__dirname);
const dataBlock = [
  startMarker,
  `    window.PRAYER_DATA = ${JSON.stringify(prayers, null, 2)};`,
  endMarker
].join("\n");

const updated = html.slice(0, start) + dataBlock + html.slice(end + endMarker.length);
fs.writeFileSync(indexPath, updated, "utf8");

console.log(`Updated index.html with ${prayers.length} text file(s).`);
