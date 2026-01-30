export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const body = await request.json();

    const name = (body.name || "").trim();
    const company = (body.company || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const message = (body.message || "").trim();
    const consent = !!body.consent;

    // Optional fields
    const role = (body.role || "").trim();
    const area = (body.area || "").trim();
    const programme = (body.programme || "").trim();
    const siteCount = (body.siteCount || "").trim();
    const premises = (body.premises || "").trim();
    const access = (body.access || "").trim();
    const startDate = (body.startDate || "").trim();
    const deadline = (body.deadline || "").trim();
    const locations = (body.locations || "").trim();
    const source = (body.source || "Website").trim();
    const services = Array.isArray(body.services) ? body.services : [];

    if (!name || !email || !message || !consent) {
      return json({ ok: false, error: "Missing required fields" }, 400);
    }

    if (!/^\S+@\S+\.[A-Za-z]{2,}$/.test(email)) {
      return json({ ok: false, error: "Invalid email" }, 400);
    }

    const toEmail = env.TO_EMAIL || "enquiries@regiscompliance.com";
    const fromEmail = env.FROM_EMAIL || "no-reply@regiscompliance.com";

    const contentText = `Source: ${source}
Name: ${name}
Company: ${company}
Role: ${role}
Area: ${area}
Email: ${email}
Phone: ${phone}

Services: ${services.join(", ")}

Programme: ${programme}
Site count: ${siteCount}
Premises: ${premises}
Access: ${access}
Preferred start: ${startDate}
Deadline: ${deadline}

Locations / postcodes:
${locations}

Notes:
${message}
`;

    const payload = {
      personalizations: [{ to: [{ email: toEmail }] }],
      from: { email: fromEmail, name: "Regis Compliance Website" },
      reply_to: { email, name },
      subject: `New enquiry (${source}): ${name}`,
      content: [{ type: "text/plain", value: contentText }]
    };

    // MailChannels (Cloudflare)
    const resp = await fetch("https://api.mailchannels.net/tx/v1/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) {
      const t = await resp.text();
      return json({ ok: false, error: "Email failed", detail: t }, 500);
    }

    return json({ ok: true }, 200);
  } catch (e) {
    return json({ ok: false, error: "Server error" }, 500);
  }
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}
