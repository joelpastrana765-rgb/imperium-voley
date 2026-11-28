const VERIFY_TOKEN = "imperium123";
const TOKEN_META = "EAAP9a9z4apYBTHZCvpXPmCJHSVeJtvHJ1xtIGR5BUEGBsl6hpqvYjCRlp5pGip0e76ZAO2BMn6xAApOfFI9NUJNVBww6vSxhDCaxhtQsdg9XQXIeVcuJHqOrBDsTV6pplf9FSJuZCIYYkhE63oZANmfNaPHaW4ZB2t703rvcnfDO6wY5ZAXZCjmEHHaC4JLRFrpO7ZChakCH9b3cZCZAhjiG7B0E3anS72QZBQx0MstxjDljAYQSKD73uJf5VrMiP2mKyCNSWVpsQ135OtgRo9M3qTVimFuIwZDZD";
const PHONE_ID = "1374654632407468";

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send('No verificado');
  }

  if (req.method === 'POST') {
    try {
      const mensaje = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
      if (mensaje) {
        const de = mensaje.from;
        const lower = (mensaje.text?.body || "").toLowerCase();
        let respuesta = "";

        if (lower.includes("precio")) {
          respuesta = "🏐 PRECIOS IMPERIUM VOLEY:\n\n- Mensualidad: $40.000\n- Inscripción: $30.000 (pago único)\n\nIncluye entrenamientos y acompañamiento en partidos.\n\n¿Quieres inscribirte? Escribe *inscribirme*";
        } else if (lower.includes("horario")) {
          respuesta = "🕒 HORARIOS IMPERIUM VOLEY:\n\n👧 MUJERES:\nMartes, Jueves y Sábado\n5pm - 9pm\n\n👦 HOMBRES:\nLunes, Miércoles y Viernes\n5pm - 9pm\n\nLugar: Aguachica, Cesar";
        } else if (lower.includes("pago")) {
          respuesta = "💳 PAGOS IMPERIUM VOLEY:\n\nNequi: 302 4404924\n\nMensualidad: $40.000\nInscripción: $30.000\n\nDespués de pagar, manda el comprobante por aquí 🙏\nDudas: +57 302 4404924 (Entrenador)";
        } else if (lower.includes("inscrib")) {
          respuesta = "📝 INSCRIPCIÓN IMPERIUM VOLEY:\n\nPara inscribirte escríbenos:\n1. Nombre completo\n2. Edad\n3. ¿Eres mujer u hombre?\n\nInscripción: $30.000\nMensualidad: $40.000\n\nEntrenador: +57 302 4404924";
        } else if (lower.includes("info")) {
          respuesta = "📋 INFORMACIÓN IMPERIUM VOLEY:\n\nEscuela de voleibol en Aguachica, Cesar.\nFormamos niñas, niños y jóvenes en técnica, juego en equipo y disciplina.\n\n👧 Mujeres: Mar, Jue y Sáb 5pm - 9pm\n👦 Hombres: Lun, Mié y Vie 5pm - 9pm\n\nEscribe *precio*, *horario* o *pago*";
        } else if (lower.includes("hola")) {
          respuesta = "👋 Hola, soy el entrenador de Imperium Voley 🏐\n\nBienvenido a la escuela de voleibol de Aguachica.\n\nEscribe *info*, *precio*, *horario* o *pago*";
        } else {
          respuesta = "No te entendí 😅 Escribe *info* para ver las opciones de voley.";
        }

        if (respuesta) {
          await fetch(`https://graph.facebook.com/v21.0/${PHONE_ID}/messages`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${TOKEN_META}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ messaging_product: 'whatsapp', to: de, text: { body: respuesta } })
          });
        }
      }
    } catch (e) { console.log(e); }
    return res.status(200).send('OK');
  }
}
