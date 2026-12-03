// fix11.cjs — Corregir backticks escapados inválidos en el script de Fase 11
const fs = require("fs");

// Buscar el archivo (puede llamarse fase.cjs o fase11.cjs)
const candidates = ["fase.cjs", "fase11.cjs", "fase11-fixed.cjs"];
let path = null;
for (const c of candidates) {
  if (fs.existsSync(c)) {
    path = c;
    break;
  }
}

if (!path) {
  console.error("\x1b[31m✗ No encontré fase.cjs ni fase11.cjs en esta carpeta.\x1b[0m");
  console.error("Decime el nombre real con:");
  console.error("  Get-ChildItem *.cjs");
  process.exit(1);
}

console.log(`\x1b[36mCorrigiendo ${path}...\x1b[0m`);

let content = fs.readFileSync(path, "utf8");
const original = content;

// Reemplazos específicos (backticks escapados fuera de template literal → backticks normales)
const replacements = [
  {
    from: 'adminCheck.includes(\\`key: "\\${s}"\\`)',
    to: 'adminCheck.includes(`key: "${s}"`)',
  },
  {
    from: 'err(\\`Faltan secciones: \\${missing.join(", ")}`)',
    to: 'err(`Faltan secciones: ${missing.join(", ")}`)',
  },
  {
    from: 'warn(\\`Aún presentes: \\${stillThere.join(", ")}`)',
    to: 'warn(`Aún presentes: ${stillThere.join(", ")}`)',
  },
  {
    from: 'err(\\`Faltan: \\${missingComp.join(", ")}`)',
    to: 'err(`Faltan: ${missingComp.join(", ")}`)',
  },
  {
    from: 'err(\\`Faltan admin: \\${adminMissing.join(", ")}`)',
    to: 'err(`Faltan admin: ${adminMissing.join(", ")}`)',
  },
];

let fixes = 0;
for (const { from, to } of replacements) {
  if (content.includes(from)) {
    content = content.split(from).join(to);
    fixes++;
    console.log(`  \x1b[32m✓ Corregido patrón ${fixes}\x1b[0m`);
  }
}

if (content !== original) {
  fs.writeFileSync(path, content, "utf8");
  console.log("");
  console.log(`\x1b[32m✅ ${fixes} correcciones aplicadas a ${path}\x1b[0m`);
  console.log("");
  console.log("Ahora corré:");
  console.log(`  node ${path}`);
  console.log("");
} else {
  console.log("");
  console.log("\x1b[33m⚠ No encontré los patrones exactos.\x1b[0m");
  console.log("Mostrame estas líneas para diagnosticar:");
  console.log("");
  const lines = content.split("\n");
  const start = Math.max(0, 926);
  for (let i = start; i < Math.min(lines.length, 935); i++) {
    console.log(`${i + 1}: ${lines[i]}`);
  }
}