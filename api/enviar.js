export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Solo POST" });
  }

  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.PHONE_NUMBER_ID || "1374654632407468";

  const { jugadores } = req.body; // viene desde tu botón

  try {
    for (const j of jugadores) {
      await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: j.telefono, // con +57 ej: +573001234567
          type: "template",
          template: {
            name: "recordatorio_pago",
            language: { code: "es" },
            components: [{
              type: "body",
              parameters: [
                { type: "text", text: j.nombre },
                { type: "text", text: `${j.mesesAdeudados} meses - Total $${j.totalAdeudado}` },
              ],
            }],
          },
        }),
      });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
