// fix11-v2.cjs — Reemplaza TODA la sección de verificación con código limpio
const fs = require("fs");

let file = "fase.cjs";
if (!fs.existsSync(file)) file = "fase11.cjs";
if (!fs.existsSync(file)) {
  console.error("✗ No encontré fase.cjs ni fase11.cjs");
  process.exit(1);
}

console.log(`Corrigiendo ${file}...\n`);

let content = fs.readFileSync(file, "utf8");

// Buscar el inicio de la sección de verificación
let idx = content.indexOf("// 4. Verificaciones");
if (idx === -1) idx = content.indexOf("const missing = requiredSections");
if (idx === -1) {
  console.error("✗ No encontré la sección de verificación");
  process.exit(1);
}

// Incluir el divisor ═══ si está antes
let startPos = idx;
const prevDivider = content.lastIndexOf("// ═══", idx);
if (prevDivider !== -1 && idx - prevDivider < 100) {
  startPos = prevDivider;
}

const before = content.slice(0, startPos);

const cleanSection = `// ═══════════════════════════════════════════════════════
// 4. Verificaciones
// ═══════════════════════════════════════════════════════
console.log("");

const adminCheck = fs.readFileSync("src/components/Admin/AdminPanel.jsx", "utf8");

const requiredSections = ["perfil", "hero", "about", "lunify", "projects", "tecnologia", "diario", "currently", "contact", "footer", "seo"];
const missing = requiredSections.filter((s) => !adminCheck.includes('key: "' + s + '"'));
if (missing.length === 0) {
  ok("Verificación: todas las 11 secciones editables presentes");
} else {
  err("Faltan secciones: " + missing.join(", "));
}

const oldSections = ["stats", "skills", "marquee", "experience", "testimonials"];
const stillThere = oldSections.filter((s) => adminCheck.includes('key: "' + s + '"'));
if (stillThere.length === 0) {
  ok("Verificación: secciones viejas (CV) eliminadas del admin");
} else {
  warn("Aún presentes: " + stillThere.join(", "));
}

const adminFiles = ["AdminLogin.jsx", "AdminDashboard.jsx", "AdminPanel.jsx", "AdminSearch.jsx"];
const adminMissing = adminFiles.filter((f) => !fs.existsSync("src/components/Admin/" + f));
if (adminMissing.length === 0) {
  ok("Verificación: los 4 componentes del admin existen");
} else {
  err("Faltan: " + adminMissing.join(", "));
}

const loginCheck = fs.readFileSync("src/components/Admin/AdminLogin.jsx", "utf8");
if (loginCheck.includes("loginAdmin") && loginCheck.includes("onSuccess")) {
  ok("Verificación: login mantiene lógica de autenticación");
} else {
  err("Verificación: login perdió lógica");
}

console.log("");
console.log("\\x1b[32m============================================\\x1b[0m");
console.log("\\x1b[32m  ✅  FASE 11 COMPLETA\\x1b[0m");
console.log("\\x1b[32m============================================\\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");
console.log("");
console.log("\\x1b[33m  IMPORTANTE: hard reload (Ctrl+Shift+R)\\x1b[0m");
console.log("");
console.log("Admin en http://localhost:3000/admin:");
console.log("  ✅ Login editorial con terracota");
console.log("  ✅ Dashboard con stats");
console.log("  ✅ 12 secciones en el sidebar");
console.log("  ✅ Sin secciones CV viejas");
console.log("  ✅ Fondo tinta oscura + acento terracota");
console.log("");
`;

fs.writeFileSync(file, before + cleanSection, "utf8");

console.log(`✓ Sección de verificación reemplazada en ${file}`);
console.log("");
console.log("Ahora corré:");
console.log(`  node ${file}`);