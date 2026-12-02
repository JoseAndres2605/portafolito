const fs = require("fs");
const p = "src/components/Hero.jsx";
if (!fs.existsSync(p)) { console.error("No encontré " + p); process.exit(1); }
let c = fs.readFileSync(p, "utf8");
c = c.replace(/import Typed from ["']react-typed["'];/, 'import { ReactTyped } from "react-typed";');
c = c.replace(/<Typed/g, "<ReactTyped").replace(/<\/Typed>/g, "</ReactTyped>");
fs.writeFileSync(p, c, "utf8");
console.log("\x1b[32m  ✓ Hero.jsx actualizado a react-typed v2\x1b[0m");
