// node prueba.mjs -> comprueba que los pedidos salgan completos con cada negocio
import assert from "node:assert"; import { readFileSync as lee, existsSync } from "node:fs"; import { arma, NEGOCIOS, ESTILOS, REVISION } from "./pedido.js";
for (const [k, n] of Object.entries(NEGOCIOS)) {
  const t = arma({ ...n, estilo: ESTILOS.calido.datos }); assert(!/undefined|\n\n\n/.test(t), k); assert(t.includes(n.titulo) && n.nunca.split("\n").every(x => t.includes(x)), k);
  assert.equal(t.includes("ADMIN_PASSWORD"), n.servidor, k); assert.equal(t.includes("PANEL PRIVADO"), n.servidor, k);
}
const vacio = arma({ titulo: "Mi sitio", publico: "todos", hace: " - uno\n\n• dos ", panel: "", nunca: "\n", estilo: "simple", servidor: true }); assert(vacio.includes("- uno\n- dos\n") && vacio.includes("- ver lo que se guardó") && !vacio.includes("- \n"));
assert(REVISION.includes("NO SE CUMPLE"));
if (existsSync("index.html")) { assert(existsSync("img/portada.jpg")); const h = lee("index.html", "utf8"); for (const [, r] of h.matchAll(/(?:src|href)="((?!https?:|#|mailto:)[^"]+)"/g)) assert(existsSync(r), "falta " + r); }
console.log("todo coincide");
