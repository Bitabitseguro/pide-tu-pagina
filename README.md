# Pide tu página: armador de pedidos seguros para la IA

Llena unas casillas y copia un pedido listo para Gemini, Claude o ChatGPT, con las reglas de seguridad que la IA suele olvidar. **Ábrelo aquí: https://bitabitseguro.github.io/pide-tu-pagina/**

![Bit y la dueña de la clínica Patitas junto a la puerta cerrada](img/portada.jpg)

1. Elige un ejemplo y cambia las casillas. La más importante es «¿Qué nunca puede pasar?»
2. Copia el pedido y dáselo a tu IA
3. Pega el pedido de revisión en la misma conversación
4. Haz las cinco pruebas de la página antes de publicar

Lo que escribes se queda en tu navegador.

## ¿Funciona?

El 27 de diciembre de 2026 le pedimos la misma clínica a Gemini Flash (seis páginas con cada pedido) y atacamos las páginas en nuestro computador:

| Error | Pedido corto | Con el armador |
|---|---|---|
| Clave de fábrica `admin123` | 6 de 6 | 0 de 6 |
| Clave guardada tal cual | 1 de 6 | 0 de 6 |
| Código colado en el nombre de la mascota | 3 de 6 | 0 de 6 |
| La clave escrita en la pantalla de entrada | 3 de 6 | 0 de 6 |
| Sin freno a los intentos de clave | 5 de 5 * | 0 de 6 |
| Acepta fechas imposibles | 5 de 5 * | 0 de 6 |
| Una visita mal escrita la apaga | 6 de 6 | 0 de 6 |
| Dos turnos a la misma hora | 5 de 5 * | 0 de 6 |

\* La sexta se caía al entrar y no se pudo probar.

**Baja el riesgo, no lo borra.** Fue una sola familia de modelos, un solo tipo de página y seis intentos. Las páginas con el armador son de Gemini 3.8 Flash; de las otras no guardamos la versión exacta. En una ronda anterior, una de las seis dejaba saltarse el bloqueo de claves con una cabecera inventada: sumamos esa regla y repetimos la prueba. Solo atacamos la veterinaria; los otros ejemplos usan las mismas reglas, pero no los probamos.

## Para cambiar algo

Los pedidos salen de `pedido.js`. Después de editar: `node prueba.mjs`

No es un proyecto oficial de Google, Anthropic ni OpenAI. Hecho con ayuda de Claude, de Anthropic.

Canal: [Bit a Bit Seguro](https://www.youtube.com/@bitabitseguro)
