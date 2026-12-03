/**
 * Ubicación (opcional) del consultorio: dirección escrita + enlace de Google Maps.
 *  - El enlace se valida (solo sitios de Google Maps) y, si trae coordenadas, se usan para poner el marcador exacto.
 *  - Sin enlace, si hay una clave de servidor (GOOGLE_MAPS_SERVER_KEY) se geocodifica la dirección.
 *  - Sin coordenadas el perfil igual muestra la dirección y un enlace "Cómo llegar" que busca esa dirección en Google Maps.
 */

export type LatLng = { lat: number; lng: number };

// Cuadro que contiene a la provincia de Santa Fe (con margen): descarta enlaces de otros lugares.
const BOX = { latMin: -34.7, latMax: -27.4, lngMin: -63.0, lngMax: -58.9 };
const inSantaFe = (p: LatLng) => p.lat >= BOX.latMin && p.lat <= BOX.latMax && p.lng >= BOX.lngMin && p.lng <= BOX.lngMax;

const FULL_HOSTS = new Set(['google.com', 'www.google.com', 'maps.google.com', 'google.com.ar', 'www.google.com.ar', 'maps.google.com.ar']);
const SHORT_HOSTS = new Set(['maps.app.goo.gl', 'goo.gl']);

/** Devuelve el enlace https de Google Maps normalizado, '' si está vacío, o null si no es de Google Maps. */
export function normalizeMapsUrl(input: string): string | '' | null {
  const raw = input.trim();
  if (!raw) return '';
  if (raw.length > 400 || /\s/.test(raw)) return null;
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  u.protocol = 'https:';
  const host = u.hostname.toLowerCase();
  const okFull = FULL_HOSTS.has(host) && (u.pathname.startsWith('/maps') || host.startsWith('maps.'));
  const okShort = SHORT_HOSTS.has(host) && (host !== 'goo.gl' || u.pathname.startsWith('/maps'));
  if (!okFull && !okShort) return null;
  if (u.username || u.password) return null;
  return u.toString();
}

const num = '(-?\\d{1,3}\\.\\d{3,})';
const PATTERNS = [
  new RegExp(`@${num},${num}`),
  new RegExp(`!3d${num}!4d${num}`),
  new RegExp(`[?&](?:q|query|ll|center|destination)=${num}(?:,|%2C)${num}`),
  new RegExp(`/place/${num},${num}`),
];

/** Saca las coordenadas de un enlace completo de Google Maps (si las tiene y caen en Santa Fe). */
export function parseMapsCoords(url: string): LatLng | null {
  let text = url;
  try {
    text = decodeURIComponent(url);
  } catch {
    /* se usa el texto tal cual */
  }
  for (const re of PATTERNS) {
    const m = re.exec(text) ?? re.exec(url);
    if (m) {
      const p = { lat: Number(m[1]), lng: Number(m[2]) };
      if (Number.isFinite(p.lat) && Number.isFinite(p.lng) && inSantaFe(p)) return p;
    }
  }
  return null;
}

/** Sigue los enlaces cortos (maps.app.goo.gl) hasta el enlace completo, sin salir de Google. */
async function expandShortLink(url: string): Promise<string | null> {
  let current = url;
  for (let i = 0; i < 4; i++) {
    const host = new URL(current).hostname.toLowerCase();
    if (!SHORT_HOSTS.has(host)) return current;
    const res = await fetch(current, { redirect: 'manual', signal: AbortSignal.timeout(4000) });
    const next = res.headers.get('location');
    if (!next) return null;
    const abs = new URL(next, current).toString();
    const safe = normalizeMapsUrl(abs);
    if (!safe) return null;
    current = safe;
  }
  return FULL_HOSTS.has(new URL(current).hostname.toLowerCase()) ? current : null;
}

async function geocode(address: string, city: string): Promise<LatLng | null> {
  const key = process.env.GOOGLE_MAPS_SERVER_KEY;
  if (!key) return null;
  const q = new URLSearchParams({
    address: `${address}, ${city}, Santa Fe, Argentina`,
    components: 'country:AR|administrative_area:Santa Fe',
    language: 'es',
    key,
  });
  const res = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?${q}`, { signal: AbortSignal.timeout(4000) });
  if (!res.ok) return null;
  const data = (await res.json()) as { status?: string; results?: { geometry?: { location?: LatLng } }[] };
  const loc = data.status === 'OK' ? data.results?.[0]?.geometry?.location : undefined;
  return loc && inSantaFe(loc) ? { lat: loc.lat, lng: loc.lng } : null;
}

/** Coordenadas del consultorio: del enlace de Google Maps o, si no, de la dirección. Nunca rompe el alta. */
export async function resolveOfficeCoords(o: { address: string; mapsUrl: string; city: string }): Promise<LatLng | null> {
  try {
    if (o.mapsUrl) {
      const full = await expandShortLink(o.mapsUrl);
      const p = full ? parseMapsCoords(full) : null;
      if (p) return p;
    }
    if (o.address) return await geocode(o.address, o.city);
  } catch (err) {
    console.error('[consultorio] no se pudieron obtener las coordenadas:', err);
  }
  return null;
}

/** Enlace "Cómo llegar": el que pegó el profesional o una búsqueda de su dirección en Google Maps. */
export function officeLink(o: { address: string | null; mapsUrl: string | null; lat: number | null; lng: number | null; city: string }): string | null {
  if (o.mapsUrl) return o.mapsUrl;
  if (o.lat != null && o.lng != null) return `https://www.google.com/maps/search/?api=1&query=${o.lat},${o.lng}`;
  if (o.address) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${o.address}, ${o.city}, Santa Fe, Argentina`)}`;
  return null;
}
