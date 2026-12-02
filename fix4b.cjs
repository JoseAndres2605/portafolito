// fix4b.cjs — Arregla el cierre del template literal roto en fase4.cjs
const fs = require("fs");

if (!fs.existsSync("fase4.cjs")) {
  console.error("❌ No encontré fase4.cjs");
  process.exit(1);
}

let c = fs.readFileSync("fase4.cjs", "utf8");
const original = c;

// Patrón real que quedó en el archivo: -->\`;  (backslash + backtick + punto y coma)
// Debe pasar a:                            -->`;
c = c.replace(/-->\\`;/g, "-->`;");

// Por si quedó otro \` suelto (defensa extra solo en esa zona)
c = c.replace(/`\);\n/g, "`);\n");

if (c !== original) {
  fs.writeFileSync("fase4.cjs", c, "utf8");
  console.log("\x1b[32m✓ fase4.cjs parcheado. Ahora corré:\x1b[0m");
  console.log("  node fase4.cjs");
} else {
  console.log("⚠️  No encontré el patrón. Corré esto y pegame la salida:");
  console.log("  Select-String -Path fase4.cjs -Pattern '\\`'");
}