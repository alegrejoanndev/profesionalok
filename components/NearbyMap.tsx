'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, LocateFixed, MapPin, MessageCircle } from 'lucide-react';
import { LOCALITY_NAMES, SANTA_FE_CENTER, distanceKm, findLocality } from '@/lib/localidades';
import { getProfession } from '@/lib/professions';
import type { MapProfessional } from '@/lib/professionals';
import { SITE } from '@/lib/site';

type Origin = { lat: number; lng: number; label: string };
type Status = 'idle' | 'locating' | 'denied' | 'unsupported' | 'error';

const SHOW = 6;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type G = any;

/** Carga la API de Google Maps una sola vez (hace falta NEXT_PUBLIC_GOOGLE_MAPS_API_KEY). */
let mapsLoader: Promise<G> | null = null;
function loadGoogleMaps(key: string): Promise<G> {
  const w = window as unknown as { google?: { maps?: unknown } };
  if (w.google?.maps) return Promise.resolve(w.google);
  if (!mapsLoader) {
    mapsLoader = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&language=es&region=AR`;
      s.async = true;
      s.onload = () => resolve((window as unknown as { google: G }).google);
      s.onerror = () => { mapsLoader = null; reject(new Error('maps')); };
      document.head.appendChild(s);
    });
  }
  return mapsLoader;
}

export function NearbyMap({ points, mapsKey }: { points: MapProfessional[]; mapsKey?: string }) {
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [mapFailed, setMapFailed] = useState(false);
  const mapEl = useRef<HTMLDivElement>(null);
  const map = useRef<G>(null);
  const markers = useRef<G[]>([]);

  const ranked = useMemo(() => {
    if (!origin) return [];
    return points
      .map((p) => ({ p, km: distanceKm(origin, p) }))
      .sort((a, b) => a.km - b.km)
      .slice(0, SHOW);
  }, [origin, points]);

  function useMyLocation() {
    if (!('geolocation' in navigator)) return setStatus('unsupported');
    setStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // La ubicación se usa solo acá, en el navegador: no se envía ni se guarda.
        setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'tu ubicación' });
        setStatus('idle');
      },
      (err) => setStatus(err.code === err.PERMISSION_DENIED ? 'denied' : 'error'),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 },
    );
  }

  function pickLocality(name: string) {
    const loc = findLocality(name);
    setOrigin(loc ? { lat: loc.lat, lng: loc.lng, label: loc.name } : null);
    setStatus('idle');
  }

  // Mapa de Google (con clave): marcadores de todos los profesionales y de la persona.
  useEffect(() => {
    if (!mapsKey || !mapEl.current) return;
    let cancelled = false;
    loadGoogleMaps(mapsKey)
      .then((google) => {
        if (cancelled || !mapEl.current) return;
        if (!map.current) {
          map.current = new google.maps.Map(mapEl.current, {
            center: SANTA_FE_CENTER, zoom: 6, mapTypeControl: false, streetViewControl: false, fullscreenControl: true,
          });
        }
        markers.current.forEach((m) => m.setMap(null));
        markers.current = [];
        const bounds = new google.maps.LatLngBounds();
        const near = origin ? new Set(ranked.map((r) => r.p.id)) : null;
        for (const p of points) {
          if (near && !near.has(p.id)) continue;
          const m = new google.maps.Marker({ map: map.current, position: { lat: p.lat, lng: p.lng }, title: `${p.name} · ${p.city}` });
          markers.current.push(m);
          bounds.extend({ lat: p.lat, lng: p.lng });
        }
        if (origin) {
          const me = new google.maps.Marker({
            map: map.current, position: { lat: origin.lat, lng: origin.lng }, title: 'Tu ubicación', zIndex: 999,
            icon: { path: google.maps.SymbolPath.CIRCLE, scale: 9, fillColor: '#04E1CD', fillOpacity: 1, strokeColor: '#082220', strokeWeight: 3 },
          });
          markers.current.push(me);
          bounds.extend({ lat: origin.lat, lng: origin.lng });
        }
        if (!bounds.isEmpty()) {
          map.current.fitBounds(bounds, 60);
          if (origin && ranked.length === 0) map.current.setZoom(10);
        }
      })
      .catch(() => !cancelled && setMapFailed(true));
    return () => { cancelled = true; };
  }, [mapsKey, origin, points, ranked]);

  const embedSrc = origin
    ? `https://www.google.com/maps?q=${origin.lat},${origin.lng}&z=11&hl=es&output=embed`
    : `https://www.google.com/maps?q=${encodeURIComponent('Santa Fe, Argentina')}&z=7&hl=es&output=embed`;
  const useIframe = !mapsKey || mapFailed;

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
      <div className="min-w-0">
        <div className="relative h-[360px] overflow-hidden rounded-[28px] border border-ink/10 bg-mint sm:h-[460px]">
          {useIframe ? (
            <iframe
              key={embedSrc}
              title="Mapa de Google"
              src={embedSrc}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div ref={mapEl} className="absolute inset-0" role="region" aria-label="Mapa de Google con los profesionales" />
          )}
        </div>
        <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-ink-soft">
          Tu ubicación se usa solo en tu navegador para ordenar los profesionales por cercanía: no la guardamos ni la
          enviamos. La distancia es aproximada, en línea recta hasta el consultorio (o la localidad del profesional, si no cargó su dirección).
        </p>
      </div>

      <div className="min-w-0">
        <p className="mb-3 text-sm font-semibold">Comenzá tu búsqueda por localidad.</p>
        <button
          type="button"
          onClick={useMyLocation}
          disabled={status === 'locating'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-base font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-ink-soft active:translate-y-0 disabled:opacity-70 sm:w-auto"
        >
          {status === 'locating' ? <Loader2 className="h-5 w-5 animate-spin" /> : <LocateFixed className="h-5 w-5" />}
          {status === 'locating' ? 'Buscando tu ubicación…' : 'Usar mi ubicación'}
        </button>

        <div className="mt-4">
          <label className="block text-sm font-medium" htmlFor="mapa-localidad">O elegí tu localidad</label>
          <select
            id="mapa-localidad"
            className="mt-1.5 w-full rounded-2xl border border-ink/20 bg-white px-4 py-3 text-base outline-none transition focus:border-ink focus:ring-4 focus:ring-aqua/40"
            value={origin && origin.label !== 'tu ubicación' ? origin.label : ''}
            onChange={(e) => pickLocality(e.target.value)}
          >
            <option value="">Seleccioná una localidad</option>
            {LOCALITY_NAMES.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>

        <div aria-live="polite" className="mt-4 text-sm">
          {status === 'denied' && (
            <p role="status" className="rounded-2xl bg-lime px-4 py-3 font-medium">
              No pudimos acceder a tu ubicación. Habilitá el permiso en tu navegador o elegí tu localidad en la lista.
            </p>
          )}
          {status === 'unsupported' && (
            <p role="status" className="rounded-2xl bg-lime px-4 py-3 font-medium">Tu navegador no permite ubicarte. Elegí tu localidad en la lista.</p>
          )}
          {status === 'error' && (
            <p role="status" className="rounded-2xl bg-lime px-4 py-3 font-medium">No pudimos ubicarte ahora. Probá de nuevo o elegí tu localidad.</p>
          )}
        </div>

        {origin && (
          <div className="mt-5">
            <h3 className="font-semibold">
              {ranked.length > 0 ? `Los más cercanos a ${origin.label}` : 'Todavía no hay profesionales cargados'}
            </h3>
            <ol className="mt-3 space-y-3">
              {ranked.map(({ p, km }) => (
                <li key={p.id} className="rounded-[22px] border border-ink/10 bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold leading-tight">{p.name}</p>
                      <p className="mt-0.5 text-sm text-ink-soft">
                        {getProfession(p.profession)?.label ?? p.profession} · {p.address ? `${p.address}, ${p.city}` : p.city}
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-mint px-3 py-1 text-xs font-semibold">
                      {km < 3 ? 'En tu zona' : `a ~${Math.round(km)} km`}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`https://wa.me/${p.whatsapp}?text=${encodeURIComponent(`Hola ${p.name.split(' ')[0]}, te encontré en ${SITE.name} y quisiera consultarte por un turno.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-semibold transition hover:bg-aqua"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" /> Escribir
                    </a>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold transition hover:bg-mint"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" /> Ver en Google Maps
                    </a>
                  </div>
                </li>
              ))}
            </ol>
            {ranked.length === 0 && (
              <p className="mt-2 text-sm text-ink-soft">Cuando se sumen profesionales de tu zona van a aparecer acá.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
