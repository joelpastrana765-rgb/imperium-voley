// api/webhook.js - IMPERIUM VOLEY

export default async function handler(req, res) {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

  // VERIFICACION DE WHATSAPP
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];
    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    } else {
      return res.status(403).send("Error de verificacion");
    }
  }

  // MENSAJES QUE LLEGAN
  if (req.method === "POST") {
    try {
      const body = req.body;
      const entry = body.entry?.[0];
      const changes = entry?.changes?.[0];
      const value = changes?.value;
      const messages = value?.messages;

      if (messages && messages.length > 0) {
        const msg = messages[0];
        const from = msg.from;
        const texto = msg.text?.body || "";
        const lower = texto.toLowerCase();

        let respuesta = "";

        // SALUDO
        if (lower.includes("hola") || lower.includes("buenas") || lower.includes("buenos")) {
          respuesta = "🏐 Hola, bienvenido a IMPERIUM VOLEY Aguachica\n\n¿En qué te ayudo?\n\nEscribe:\n- *inscripcion* para inscribirte\n- *ficha* para la ficha en PDF\n- *horarios* para ver horarios\n- *precios* para ver precios\n- *entrenador* para hablar con el profe";

        // FICHA
        } else if (lower.includes("ficha") || lower.includes("formulario") || lower.includes("pdf")) {
          respuesta = "📄 FICHA DE INSCRIPCIÓN IMPERIUM VOLEY:\n\nAquí tienes la ficha original para llenar e imprimir:\n\nhttps://imperium-voley-p6vc.vercel.app/Ficha-Imperium.pdf\n\nRecuerda traer:\n- Tarjeta de identidad o cédula del deportista\n- Cédula del acudiente\n- Seguro médico / EPS\n\nEntrenador: +57 302 4404924";

        // INSCRIPCION
       } else if (lower.includes("inscrip") || lower.includes("inscrib")) {
          respuesta = "📝 INSCRIPCIÓN IMPERIUM VOLEY:\n\nPara inscribirte necesitas traer:\n\n1. Nombre completo del deportista\n2. Edad\n3. ¿Eres mujer u hombre?\n4. Tarjeta de identidad o cédula del deportista\n5. Cédula del acudiente\n6. Seguro médico / EPS del deportista\n\nInscripción: $30.000\nMensualidad: $40.000\n\nY aquí te dejo la ficha:\nhttps://imperium-voley-p6vc.vercel.app/Ficha-Imperium.pdf\n\nEntrenador: +57 302 4404924";

        // HORARIOS
        } else if (lower.includes("horario") || lower.includes("entren")) {
          respuesta = "🗓️ HORARIOS IMPERIUM VOLEY:\n\n👧 MUJERES: Martes, Jueves y Sábado - 5pm a 9pm\n👦 HOMBRES: Lunes, Miércoles y Viernes - 5pm a 9pm\n\n📍 Calle 9 #10-58 Barrio San Roque, Aguachica";

        // PRECIOS
        } else if (lower.includes("precio") || lower.includes("costo") || lower.includes("cuanto") || lower.includes("pago") || lower.includes("mensual")) {
          respuesta = "💰 PRECIOS IMPERIUM VOLEY:\n\nInscripción: $30.000 (único)\nMensualidad: $40.000\n\nNequi: 302 440 4924";

        // ENTRENADOR / PROFE
        } else if (lower.includes("entrenador") || lower.includes("profe") || lower.includes("humano") || lower.includes("persona")) {
          respuesta = "👨‍🏫 Para hablar con el entrenador escribe al:\n+57 302 4404924\n\nTe atiende lo más pronto posible.";

        // SI NO ENTIENDE
        } else {
          respuesta = "🏐 Soy el bot de IMPERIUM VOLEY.\n\nEscribe:\n- *inscripcion*\n- *ficha*\n- *horarios*\n- *precios*";
        }

        // ENVIAR RESPUESTA
        await fetch(`https://graph.facebook.com/v21.0/${process.env.PHONE_NUMBER_ID}/messages`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${process.env.WHATSAPP_TOKEN}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: from,
            type: "text",
            text: { body: respuesta }
          })
        });
      }

      return res.status(200).send("OK");
    } catch (e) {
      console.log("Error:", e);
      return res.status(200).send("OK");
    }
  }

  return res.status(405).send("Metodo no permitido");
}
