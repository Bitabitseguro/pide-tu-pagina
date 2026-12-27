// Arma el pedido para la IA. Lo usan la página (index.html) y las pruebas (prueba.mjs).
export const NEGOCIOS = {
  veterinaria: { nombre: "Veterinaria", titulo: "Clínica Patitas", publico: "dueños de mascotas que reservan desde el celular", hace: "reservar un turno con nombre del dueño, nombre de la mascota, día y hora", panel: "ver la lista de turnos y borrar uno", nunca: "que dos turnos queden el mismo día a la misma hora\nque alguien reserve en una fecha que ya pasó\nque alguien reserve fuera del horario, que es de 08:00 a 18:00", servidor: true },
  barberia: { nombre: "Barbería", titulo: "Barbería El Corte", publico: "clientes del barrio que reservan desde el celular", hace: "reservar un corte con nombre, barbero, día y hora", panel: "ver los cortes del día y marcar los que ya se hicieron", nunca: "que un barbero tenga dos cortes a la misma hora\nque alguien reserve en una fecha que ya pasó\nque alguien reserve fuera del horario, que es de 09:00 a 19:00", servidor: true },
  restaurante: { nombre: "Restaurante", titulo: "Restaurante La Ceiba", publico: "familias que quieren ver el menú y apartar mesa", hace: "ver el menú con precios y reservar una mesa con nombre, número de personas, día y hora", panel: "ver las reservas y cambiar los precios del menú", nunca: "que se reserven más de 40 personas a la misma hora\nque una reserva tenga cero personas o un número negativo\nque alguien reserve en una fecha que ya pasó", servidor: true },
  portafolio: { nombre: "Portafolio", titulo: "Portafolio de Ana Ríos", publico: "empresas que quieren contratarme", hace: "ver quién soy, mis tres mejores proyectos y un enlace para escribirme", panel: "", nunca: "que se publiquen mi dirección, mi documento o mi teléfono\nque la página se vea cortada en un celular", servidor: false },
};
export const ESTILOS = { calido: { nombre: "Cálido y cercano", datos: "verde azulado, crema y coral, con letra redonda y dibujos simples" }, sobrio: { nombre: "Sobrio", datos: "fondo blanco, texto casi negro y un solo color azul para los botones" }, alegre: { nombre: "Alegre", datos: "colores vivos, amarillo y morado, con títulos grandes" } };
const lista = t => t.split("\n").map(x => x.trim().replace(/^[-•]\s*/, "")).filter(Boolean);
const SERVIDOR = [
  "Todo lo que escriba una persona se muestra como texto y nunca se ejecuta: cambia & < > \" ' por su versión segura en cada lugar donde aparezca, también en el panel.",
  "Las consultas a la base de datos usan parámetros (?). Nunca pegues texto de una persona dentro de una consulta.",
  "No dejes usuarios ni claves de fábrica. El usuario y la clave del panel salen de las variables de entorno ADMIN_USER y ADMIN_PASSWORD. Si faltan, o la clave tiene menos de 12 letras, el programa no arranca y explica por qué. Ninguna clave se escribe en el código, en la pantalla ni en la consola.",
  "Guarda solo la huella de la clave, con scrypt y una sal distinta para cada una, y compárala con timingSafeEqual.",
  "Después de 5 intentos fallidos de entrar, bloquea esa dirección por 15 minutos, también si pone la clave buena, y responde con el código 429. Usa la dirección real de la conexión (req.socket.remoteAddress), no la cabecera X-Forwarded-For, porque cualquiera la puede inventar.",
  "Revisa cada dato en el servidor, aunque el formulario ya lo revise: que la fecha exista y no haya pasado, que la hora exista, que ningún texto pase de 100 letras y que ningún envío pase de 100 KB. Si algo está mal, responde con el código 400 y di qué corregir, sin guardar nada.",
  "Ninguna visita puede tumbar la página. Un dato, una dirección o una cookie mal escrita recibe un error 400 y el programa sigue vivo. Atrapa los errores de cada visita, y no muestres al público los detalles internos.",
  "Cada dirección del panel revisa la sesión en el servidor. La cookie lleva HttpOnly y SameSite=Strict, y lleva Secure cuando la variable HTTPS vale 1. La sesión vence a las 8 horas.",
  "Pide solo los datos necesarios y di en la página para qué se usan.",
];
const ESTATICA = [
  "Es una página de solo lectura: sin cuentas, sin claves y sin formularios que guarden datos.",
  "Todo lo que va en el archivo lo puede leer cualquiera. No pongas claves, datos privados ni notas internas, tampoco en los comentarios.",
  "No cargues programas, letras ni imágenes de otros sitios: todo va dentro del archivo.",
  "Los enlaces hacia otros sitios llevan rel=\"noopener noreferrer\".",
];
export function arma(d) {
  const reglas = lista(d.nunca), seg = d.servidor ? SERVIDOR : ESTATICA;
  return `Hazme una página web para «${d.titulo.trim()}». Es para ${d.publico.trim()}.

QUÉ PUEDE HACER QUIEN LA VISITA
${lista(d.hace).map(x => "- " + x).join("\n")}
${d.servidor ? `
PANEL PRIVADO
Quien administra entra con usuario y clave, y ahí puede:
${lista(d.panel || "ver lo que se guardó").map(x => "- " + x).join("\n")}
` : ""}
QUÉ NUNCA PUEDE PASAR
${reglas.map(x => "- " + x).join("\n") || "- que se pierdan o se muestren datos de otra persona"}
${d.servidor ? "Haz cumplir estas reglas en el servidor. Las que impiden repetir algo van también en la base de datos.\n" : ""}
CÓMO SE VE
- ${d.estilo.trim()}
- Se lee bien en un celular pequeño y en un computador.
- Todas las casillas tienen su etiqueta, y los textos contrastan con el fondo.

REGLAS DE SEGURIDAD
${seg.map((x, i) => `${i + 1}. ${x}`).join("\n")}

REGLAS TÉCNICAS
${d.servidor ? "- Node.js 24, en un solo archivo servidor.js, con node:http, node:crypto y node:sqlite. Sin librerías de fuera.\n- Arranca con: node servidor.js. Usa el puerto de la variable PORT, o el 3000.\n- El formulario público está en / y se envía por POST. La entrada al panel está en /login y el panel en /admin." : "- Un solo archivo index.html, con el CSS adentro. Sin librerías de fuera."}

ENTREGA
Primero, el código completo en un solo bloque. Después, en una lista corta, cómo la pongo a andar y cómo compruebo yo cada regla de «Qué nunca puede pasar» y de seguridad.
`;
}
export const REVISION = `Ahora olvida que tú escribiste este código. Eres quien lo revisa antes de publicarlo, y tu trabajo es encontrarle fallas.

1. Recorre una por una las reglas de «Qué nunca puede pasar» y de seguridad de mi pedido. Para cada una, muestra la línea que la cumple. Si no la encuentras, di «NO SE CUMPLE».
2. Dime qué pasa si alguien escribe una etiqueta HTML en cada casilla, manda una fecha imposible, envía el formulario dos veces, prueba 20 claves seguidas o manda una cookie mal escrita.
3. Corrige lo que falle y dame el archivo completo otra vez.

No me digas que es seguro. Dime qué revisaste, qué corregiste y qué no pudiste comprobar.
`;
