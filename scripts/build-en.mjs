// Genera public/i18n/en.js a partir de src/i18n/en.json. Correr tras editar el JSON:
//   node scripts/build-en.mjs
import { readFileSync, writeFileSync } from "node:fs";
const dict = JSON.parse(readFileSync("src/i18n/en.json", "utf8"));
for (const [es, en] of Object.entries(dict.text)) {
  if (es.split("¦").length !== en.split("¦").length) throw new Error(`Distinto número de tramos (¦): ${es}`);
}
writeFileSync("public/i18n/en.js", `window.__FICC_EN=${JSON.stringify(dict)};\n`);
console.log(Object.keys(dict.text).length, "textos,", Object.keys(dict.split).length, "títulos animados");
