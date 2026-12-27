const TO = "drjunesmarie@gmail.com";
const FROM = { email: "formulaire@drjunesmarie.net", name: "Site Dr Junes" };
const EMAIL_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

const reply = (status, ok) => Response.json({ ok }, { status });

// Les champs d'une ligne finissent dans l'objet ou les en-têtes : pas de saut de ligne.
const line = (value, max) =>
  typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "";

async function handleContact(request, env) {
  if (request.method !== "POST") return reply(405, false);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, false);

  const ip = request.headers.get("CF-Connecting-IP") ?? "inconnue";
  const { success } = await env.CONTACT_LIMIT.limit({ key: ip });
  if (!success) return reply(429, false);

  const raw = await request.text();
  if (raw.length > 20000) return reply(413, false);
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply(400, false);
  }
  if (!data || typeof data !== "object") return reply(400, false);

  // Champ invisible : seuls les robots le remplissent. On ne leur signale rien.
  if (data.website) return reply(200, true);

  const name = line(data.name, 100);
  const email = line(data.email, 200);
  const phone = line(data.phone, 40);
  const message = typeof data.message === "string" ? data.message.trim().slice(0, 5000) : "";
  if (!name || !message || !EMAIL_RE.test(email)) return reply(400, false);

  try {
    await env.EMAIL.send({
      to: TO,
      from: FROM,
      replyTo: email,
      subject: `Demande de contact - ${name}`,
      text: `Nom : ${name}\nEmail : ${email}\nTéléphone : ${phone || "non renseigné"}\n\nMessage :\n${message}\n`,
    });
  } catch (error) {
    // Ne jamais journaliser le contenu : il peut contenir des données de santé.
    console.error("Envoi impossible", error?.code ?? error?.name);
    return reply(502, false);
  }
  return reply(200, true);
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === "/api/contact") return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
