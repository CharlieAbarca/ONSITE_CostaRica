// Correo HTML que recibe ONSITE cuando alguien envía "Request a Proposal".
// Tablas y estilos en línea para que se vea bien en Gmail, Outlook y Apple Mail.
import { needs, propertyTypes, locations, bedrooms } from '../src/data/site.js';

const NAVY = '#0b2545';
const BLUE = '#1a9ad6';
const CELESTE_BG = '#e2f4fd';
const MUTED = '#5b6b80';
const LINE = '#e3e9f0';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const label = (list, v) => list.find((o) => o.value === v)?.es || v || '—';

function channelOf(source, site) {
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
  const u = source.utm || {};
  if (u.source) return `Campaña: ${[u.source, u.medium].filter(Boolean).join(' / ')}${u.campaign ? ` · ${u.campaign}` : ''}`;
  const h = host(source.referrer);
  if (!h || h === host(site)) return 'Directo (escribió la dirección, un favorito o un enlace sin origen)';
  if (/(^|\.)google\./.test(h)) return 'Google (búsqueda)';
  if (/(^|\.)(bing|yahoo|duckduckgo|ecosia)\./.test(h)) return `Buscador (${h})`;
  if (/(facebook|fb)\.(com|me)$/.test(h)) return 'Facebook';
  if (/instagram\.com$/.test(h)) return 'Instagram';
  if (/(wa\.me|whatsapp\.com|l\.wl\.co)$/.test(h)) return 'WhatsApp';
  if (/(t\.co|twitter\.com|x\.com)$/.test(h)) return 'X / Twitter';
  if (/linkedin\.com$/.test(h)) return 'LinkedIn';
  if (/youtube\.com$/.test(h)) return 'YouTube';
  if (/(airbnb|vrbo|booking)\./.test(h)) return `Plataforma de alquiler (${h})`;
  return `Otro sitio web (${h})`;
}

const row = (k, v) => `
  <tr>
    <td style="padding:10px 0;border-bottom:1px solid ${LINE};width:38%;vertical-align:top;font:600 13px/1.4 Arial,Helvetica,sans-serif;color:${MUTED};">${esc(k)}</td>
    <td style="padding:10px 0;border-bottom:1px solid ${LINE};vertical-align:top;font:15px/1.45 Arial,Helvetica,sans-serif;color:${NAVY};">${v}</td>
  </tr>`;

const section = (title, inner) => `
  <tr><td style="padding:26px 32px 0;">
    <div style="font:700 11px/1 Arial,Helvetica,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${BLUE};padding-bottom:8px;border-bottom:2px solid ${BLUE};display:inline-block;">${esc(title)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-top:6px;">${inner}</table>
  </td></tr>`;

export function buildProposalEmail(f, source, site) {
  const when = new Intl.DateTimeFormat('es-CR', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Costa_Rica' }).format(new Date());
  const typeL = label(propertyTypes, f.property_type);
  const locL = label(locations, f.location);
  const bedL = label(bedrooms, f.bedrooms);
  const needsL = f.needs.map((n) => label(needs, n));
  const channel = channelOf(source, site);
  const prefill = (source.prefill || '').replace(/(type|location|need)=([\w,-]+)/g, (_, k, v) => {
    const list = { type: propertyTypes, location: locations, need: needs }[k];
    const name = { type: 'Tipo', location: 'Ubicación', need: 'Necesidad' }[k];
    return `${name}: ${v.split(',').map((x) => label(list, x)).join(', ')}`;
  });
  const digits = f.phone.replace(/\D/g, '');
  const langL = f.lang === 'es' ? 'Español' : 'Inglés';

  const subject = `Nueva solicitud de propuesta: ${f.name} · ${typeL}, ${locL}`;

  const chips = needsL
    .map((n) => `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;border-radius:3px;background:${CELESTE_BG};color:${NAVY};font:600 13px Arial,Helvetica,sans-serif;">${esc(n)}</span>`)
    .join('');

  const utm = source.utm || {};
  const utmTxt = Object.entries(utm).map(([k, v]) => `utm_${k}=${v}`).join(' · ');
  const link = (u) => (u ? `<a href="${esc(u)}" style="color:${BLUE};text-decoration:none;word-break:break-all;">${esc(u)}</a>` : '—');
  const pageUrl = source.page ? site + source.page : '';
  const landingUrl = source.landing ? site + source.landing : '';

  const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f2f6fa;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(f.name)} quiere una propuesta: ${esc(needsL.join(', '))} · ${esc(locL)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f6fa;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid ${LINE};border-radius:6px;overflow:hidden;">
  <tr><td style="padding:22px 32px 14px;background:#ffffff;">
    <img src="${site}/images/correo.png" width="400" alt="ONSITE Costa Rica · Property Management" style="display:block;width:400px;max-width:100%;height:auto;border:0;">
  </td></tr>
  <tr><td style="height:4px;background:${BLUE};line-height:4px;font-size:0;">&nbsp;</td></tr>
  <tr><td style="padding:28px 32px 6px;background:${NAVY};">
    <div style="font:700 11px/1 Arial,Helvetica,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#5ec8f2;">Nueva solicitud de propuesta</div>
    <div style="font:400 26px/1.25 Georgia,'Times New Roman',serif;color:#ffffff;padding:10px 0 6px;">${esc(f.name)}</div>
    <div style="font:14px/1.5 Arial,Helvetica,sans-serif;color:#c9d6e6;padding-bottom:22px;">${esc(typeL)} · ${esc(locL)} · ${esc(/^\d/.test(bedL) ? bedL + ' hab.' : bedL)}</div>
  </td></tr>
  <tr><td style="padding:22px 32px 0;">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:10px;"><a href="mailto:${esc(f.email)}?subject=${encodeURIComponent('Tu propuesta de administración · ONSITE Costa Rica')}" style="display:inline-block;padding:12px 20px;background:${NAVY};color:#ffffff;border-radius:3px;font:600 14px Arial,Helvetica,sans-serif;text-decoration:none;">Responder por correo</a></td>
      ${digits.length >= 7 ? `<td><a href="https://wa.me/${digits}" style="display:inline-block;padding:11px 19px;border:1px solid #25d366;color:#128c4b;border-radius:3px;font:600 14px Arial,Helvetica,sans-serif;text-decoration:none;">Escribir por WhatsApp</a></td>` : ''}
    </tr></table>
  </td></tr>
  ${section('Contacto',
    row('Nombre', esc(f.name)) +
    row('Correo', `<a href="mailto:${esc(f.email)}" style="color:${BLUE};text-decoration:none;">${esc(f.email)}</a>`) +
    row('Teléfono / WhatsApp', esc(f.phone)) +
    row('Dónde vive', esc(f.residence)) +
    row('Idioma del sitio', langL))}
  ${section('Propiedad',
    row('Tipo', esc(typeL)) +
    row('Ubicación', esc(locL)) +
    row('Habitaciones', esc(bedL)))}
  <tr><td style="padding:26px 32px 0;">
    <div style="font:700 11px/1 Arial,Helvetica,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${BLUE};padding-bottom:8px;border-bottom:2px solid ${BLUE};display:inline-block;">Qué necesita</div>
    <div style="padding-top:14px;">${chips}</div>
  </td></tr>
  <tr><td style="padding:20px 32px 0;">
    <div style="font:700 11px/1 Arial,Helvetica,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${BLUE};padding-bottom:8px;border-bottom:2px solid ${BLUE};display:inline-block;">Mensaje</div>
    <div style="margin-top:14px;padding:16px 18px;background:#f6f9fc;border-left:3px solid ${BLUE};border-radius:3px;font:15px/1.6 Arial,Helvetica,sans-serif;color:${NAVY};white-space:pre-wrap;">${f.message ? esc(f.message) : '<span style="color:' + MUTED + ';">Sin mensaje adicional.</span>'}</div>
  </td></tr>
  <tr><td style="padding:26px 32px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CELESTE_BG};border-radius:4px;">
      <tr><td style="padding:18px 20px 8px;">
        <div style="font:700 11px/1 Arial,Helvetica,sans-serif;letter-spacing:2px;text-transform:uppercase;color:${NAVY};">Canal de origen</div>
        <div style="font:700 17px/1.4 Arial,Helvetica,sans-serif;color:${NAVY};padding-top:8px;">${esc(channel)}</div>
      </td></tr>
      <tr><td style="padding:0 20px 14px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${row('Formulario', esc(source.form || 'Request a Proposal'))}
          ${row('Página del envío', (source.pageTitle ? esc(source.pageTitle) + '<br>' : '') + link(pageUrl))}
          ${row('Primera página visitada', link(landingUrl))}
          ${row('Sitio de procedencia', link(source.referrer))}
          ${utmTxt ? row('Campaña (UTM)', esc(utmTxt)) : ''}
          ${prefill ? row('Llegó preseleccionado', esc(prefill)) : ''}
          ${row('Dispositivo', esc(source.device || '—'))}
          ${source.country ? row('Ubicación aproximada', esc([source.city, source.country].filter(Boolean).join(', '))) : ''}
          ${row('Fecha', esc(when) + ' (hora de Costa Rica)')}
        </table>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:26px 32px 28px;font:12px/1.6 Arial,Helvetica,sans-serif;color:${MUTED};">
    Puedes responder directamente a este correo: la respuesta le llega a ${esc(f.email)}.<br>
    Enviado desde el formulario de <a href="${site}" style="color:${BLUE};text-decoration:none;">${esc(site.replace(/^https?:\/\//, ''))}</a>.
  </td></tr>
</table>
</td></tr></table>
</body></html>`;

  const text = [
    'NUEVA SOLICITUD DE PROPUESTA · ONSITE Costa Rica', '',
    `Nombre: ${f.name}`, `Correo: ${f.email}`, `Teléfono/WhatsApp: ${f.phone}`, `Dónde vive: ${f.residence}`, `Idioma del sitio: ${langL}`, '',
    `Tipo de propiedad: ${typeL}`, `Ubicación: ${locL}`, `Habitaciones: ${bedL}`, `Qué necesita: ${needsL.join(', ')}`, '',
    `Mensaje: ${f.message || '—'}`, '',
    `CANAL DE ORIGEN: ${channel}`,
    `Formulario: ${source.form || 'Request a Proposal'}`, `Página del envío: ${pageUrl || '—'}`, `Primera página visitada: ${landingUrl || '—'}`,
    `Sitio de procedencia: ${source.referrer || '—'}`, utmTxt ? `UTM: ${utmTxt}` : null, prefill ? `Llegó preseleccionado: ${prefill}` : null,
    `Dispositivo: ${source.device || '—'}`, `Fecha: ${when} (hora de Costa Rica)`,
  ].filter((l) => l !== null).join('\n');

  return { subject, html, text };
}
