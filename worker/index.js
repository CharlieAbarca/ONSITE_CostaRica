// Worker de Cloudflare: sirve el sitio estático (dist/) y recibe el formulario
// "Request a Proposal" en POST /api/proposal, que envía un correo al dueño.
//
// Configuración en Cloudflare (Workers > onsite-costarica > Settings > Variables and Secrets):
//   RESEND_API_KEY  (Secret)  clave de https://resend.com  — obligatoria
//   MAIL_TO         (Text)    destinatario(s), separados por coma. Por defecto info@onsite-costarica.com
//   MAIL_FROM       (Text)    remitente. Por defecto "ONSITE Website <onboarding@resend.dev>"
//                             (con un dominio verificado en Resend: "ONSITE Website <web@onsite-costarica.com>")
import { buildProposalEmail } from './email.js';

const MAX = { name: 100, email: 120, phone: 30, residence: 100, message: 1500, short: 60, url: 500 };

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const clip = (v, n) => String(v ?? '').trim().slice(0, n);

// GET /api/proposal: diagnóstico rápido (no muestra claves)
function status(env) {
  return json(200, {
    ok: !!env.RESEND_API_KEY && !!env.MAIL_TO,
    resend_api_key: env.RESEND_API_KEY ? 'configurada' : 'FALTA (Settings > Variables and Secrets del Worker, tipo Secret)',
    mail_to: env.MAIL_TO ? 'configurado' : 'FALTA (se usará info@onsite-costarica.com)',
    mail_from: env.MAIL_FROM || 'ONSITE Website <onboarding@resend.dev> (por defecto)',
  });
}

export async function handleProposal(request, env) {
  if (request.method === 'GET') {
    // /api/proposal?test=<correo de MAIL_TO> envía un correo de prueba y muestra la respuesta de Resend
    const test = new URL(request.url).searchParams.get('test');
    if (test && env.RESEND_API_KEY && test.trim().toLowerCase() === String(env.MAIL_TO || '').split(',')[0].trim().toLowerCase()) {
      const r = await sendEmail(env, {
        to: [test.trim()],
        subject: 'Prueba de correo · ONSITE website',
        html: '<p>Si recibes este correo, el formulario <b>Request a Proposal</b> ya puede enviar correos.</p>',
        text: 'Si recibes este correo, el formulario Request a Proposal ya puede enviar correos.',
      });
      return json(r.ok ? 200 : 502, { test: r.ok ? 'enviado' : 'falló', resend_status: r.status, resend_respuesta: r.body });
    }
    return status(env);
  }
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method' });

  // Solo aceptamos envíos desde el propio sitio
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json(403, { ok: false, error: 'origin' });

  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: 'body' });
  }
  if (data.company) return json(200, { ok: true }); // honeypot: bots

  const f = {
    name: clip(data.name, MAX.name),
    email: clip(data.email, MAX.email),
    phone: clip(data.phone, MAX.phone),
    residence: clip(data.residence, MAX.residence),
    property_type: clip(data.property_type, MAX.short),
    location: clip(data.location, MAX.short),
    bedrooms: clip(data.bedrooms, MAX.short),
    needs: (Array.isArray(data.needs) ? data.needs : []).map((n) => clip(n, MAX.short)).slice(0, 10),
    message: clip(data.message, MAX.message),
    lang: data.lang === 'es' ? 'es' : 'en',
  };
  const bad =
    f.name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email) ||
    f.phone.replace(/\D/g, '').length < 7 ||
    f.residence.length < 2 ||
    !f.property_type || !f.location || !f.bedrooms || !f.needs.length;
  if (bad) return json(422, { ok: false, error: 'invalid' });

  const s = data.source && typeof data.source === 'object' ? data.source : {};
  const source = {
    form: clip(s.form, MAX.short),
    page: clip(s.page, MAX.url),
    pageTitle: clip(s.pageTitle, 200),
    landing: clip(s.landing, MAX.url),
    referrer: clip(s.referrer, MAX.url),
    utm: Object.fromEntries(
      ['source', 'medium', 'campaign', 'term', 'content'].map((k) => [k, clip(s.utm?.[k], 120)]).filter(([, v]) => v),
    ),
    prefill: clip(s.prefill, 200),
    device: clip(s.device, 20),
    country: request.cf?.country || '',
    city: request.cf?.city || '',
  };

  if (!env.RESEND_API_KEY) return json(503, { ok: false, error: 'not-configured' });

  const site = new URL(request.url).origin;
  const { subject, html, text } = buildProposalEmail(f, source, site);
  const to = String(env.MAIL_TO || 'info@onsite-costarica.com').split(',').map((x) => x.trim()).filter(Boolean);

  const r = await sendEmail(env, { to, reply_to: f.email, subject, html, text });
  if (!r.ok) {
    console.error(`Resend rechazó el envío (HTTP ${r.status}): ${r.body}`);
    let message = '';
    try { message = JSON.parse(r.body).message || ''; } catch {}
    return json(502, { ok: false, error: 'send', status: r.status, detail: message.slice(0, 300) });
  }
  return json(200, { ok: true });
}

async function sendEmail(env, msg) {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${String(env.RESEND_API_KEY).trim()}`, 'content-type': 'application/json', 'user-agent': 'onsite-costarica-worker/1.0' },
      body: JSON.stringify({ from: env.MAIL_FROM || 'ONSITE Website <onboarding@resend.dev>', ...msg }),
    });
    return { ok: res.ok, status: res.status, body: (await res.text()).slice(0, 1000) };
  } catch (e) {
    return { ok: false, status: 0, body: String(e) };
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/proposal') return handleProposal(request, env);
    return env.ASSETS.fetch(request);
  },
};
