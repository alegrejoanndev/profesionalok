import { and, desc, eq, gt, inArray, isNull, or, sql } from 'drizzle-orm';
import { professionals } from '@/db/schema';
import { ALL_APPROACHES, ALL_SPECIALTIES, LOCALITY_SUGGESTIONS, parseZonas } from './catalog';
import { getDb, hasDatabase } from './db';
import { findLocality } from './localidades';
import { officeLink } from './office';

/** Solo estos campos son públicos. NUNCA expongas email, titleDocPath, regularizeToken, etc. */
export type PublicProfessional = {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  profession: string; // slug de lib/professions.ts
  city: string;
  province: string;
  licenseType: string;
  licenseNumber: string;
  photoUrl: string | null;
  phone: string; // solo dígitos, formato internacional (ej: 5493482...)
  officeAddress: string | null; // consultorio (opcional)
  officeMapsUrl: string | null; // enlace de Google Maps que pegó el profesional
  officeLat: number | null;
  officeLng: number | null;
  whatsapp: string | null; // WhatsApp propio (si falta, se usa `phone`)
  instagram: string | null; // enlaces https a la red del profesional
  facebook: string | null;
  linkedin: string | null;
  specialties: string[];
  corrientes: string[];
  ageGroups: string[];
  modalidad: string; // PRESENCIAL | ONLINE | AMBAS
  obrasSociales: string[];
};

const publicColumns = {
  id: professionals.id,
  slug: professionals.slug,
  firstName: professionals.firstName,
  lastName: professionals.lastName,
  profession: professionals.profession,
  city: professionals.city,
  province: professionals.province,
  licenseType: professionals.licenseType,
  licenseNumber: professionals.licenseNumber,
  photoUrl: professionals.photoUrl,
  phone: professionals.phone,
  officeAddress: professionals.officeAddress,
  officeMapsUrl: professionals.officeMapsUrl,
  officeLat: professionals.officeLat,
  officeLng: professionals.officeLng,
  whatsapp: professionals.whatsapp,
  instagram: professionals.instagram,
  facebook: professionals.facebook,
  linkedin: professionals.linkedin,
  specialties: professionals.specialties,
  corrientes: professionals.corrientes,
  ageGroups: professionals.ageGroups,
  modalidad: professionals.modalidad,
  obrasSociales: professionals.obrasSociales,
};

/**
 * Regla de visibilidad pública (una sola definición, usala en todas las consultas):
 * suscripción al día + matrícula verificada (aprobado) + sin borrado lógico.
 */
export const publicWhere = () =>
  and(
    eq(professionals.status, 'ACTIVE'),
    eq(professionals.verificationStatus, 'APPROVED'),
    isNull(professionals.deletedAt),
    // Cancelación: sigue visible hasta que termine el período ya abonado (o bonificado)
    or(isNull(professionals.visibleUntil), gt(professionals.visibleUntil, sql`now()`)),
  );

// Datos FICTICIOS para ver el diseño sin base de datos. Se usan solo si no hay DATABASE_URL.
type DemoExtra = Pick<PublicProfessional, 'specialties' | 'corrientes' | 'ageGroups' | 'modalidad' | 'obrasSociales'> &
  Partial<Pick<PublicProfessional, 'instagram' | 'facebook' | 'linkedin' | 'officeAddress' | 'officeLat' | 'officeLng'>>;
const mk = (
  n: number, firstName: string, lastName: string, profession: string, city: string, extra: DemoExtra,
): PublicProfessional => ({
  id: `demo-${n}`, slug: `demo-${n}`, firstName, lastName, profession, city, province: 'Santa Fe',
  licenseType: 'MP', licenseNumber: String(1000 + n * 137), photoUrl: null, phone: `54934820000${n}0`,
  whatsapp: null, instagram: null, facebook: null, linkedin: null,
  officeAddress: null, officeMapsUrl: null, officeLat: null, officeLng: null, ...extra,
});
const DEMO: PublicProfessional[] = [
  mk(1, 'Lucía', 'Fernández', 'psicologia', 'Reconquista', {
    instagram: 'https://www.instagram.com/lucia.psicologia', linkedin: 'https://www.linkedin.com/in/lucia-fernandez',
    officeAddress: 'San Martín 1234', officeLat: -29.1469, officeLng: -59.6498,
    specialties: ['Psicología clínica', 'Ansiedad y estrés'], corrientes: ['Cognitivo-conductual (TCC)'],
    ageGroups: ['adolescentes', 'adultos'], modalidad: 'AMBAS', obrasSociales: ['IAPOS (Santa Fe)', 'OSDE', 'Particular (sin obra social)'],
  }),
  mk(2, 'Martín', 'Gómez', 'psicologia', 'Romang', {
    specialties: ['Adolescencias', 'Adicciones'], corrientes: ['Gestalt', 'Humanista'],
    ageGroups: ['adolescentes', 'adultos'], modalidad: 'PRESENCIAL', obrasSociales: ['PAMI', 'IAPOS (Santa Fe)'],
  }),
  mk(3, 'Carolina', 'Ruiz', 'psicologia', 'Villa Ocampo', {
    instagram: 'https://www.instagram.com/carolina.ruiz.psi', facebook: 'https://www.facebook.com/carolinaruizpsicologia',
    specialties: ['Infancias', 'Terapia familiar'], corrientes: ['Sistémica'],
    ageGroups: ['ninos', 'adolescentes'], modalidad: 'ONLINE', obrasSociales: ['Particular (sin obra social)'],
  }),
  mk(4, 'Julián', 'Acosta', 'psicologia', 'Reconquista', {
    specialties: ['Terapia de pareja', 'Duelo y pérdidas'], corrientes: ['Psicoanálisis lacaniano'],
    ageGroups: ['adultos'], modalidad: 'PRESENCIAL', obrasSociales: ['IAPOS (Santa Fe)', 'Sancor Salud', 'Swiss Medical'],
  }),
  mk(5, 'Sofía', 'Benítez', 'psicologia', 'Avellaneda', {
    specialties: ['Infancias', 'Adolescencias', 'Psicopedagogía clínica'], corrientes: ['Psicoanalítica', 'Terapia de juego'],
    ageGroups: ['ninos', 'adolescentes'], modalidad: 'AMBAS', obrasSociales: ['Incluir Salud', 'Particular (sin obra social)'],
  }),
  mk(6, 'Andrés', 'Molina', 'psicologia', 'Villa Ocampo', {
    specialties: ['Psicología clínica', 'Trauma y estrés postraumático'], corrientes: ['EMDR', 'Cognitivo-conductual (TCC)'],
    ageGroups: ['adultos'], modalidad: 'AMBAS', obrasSociales: ['PAMI', 'IAPOS (Santa Fe)', 'OSECAC (Empleados de Comercio)'],
  }),
];

/** Quita tildes y pasa a minúsculas, para que "cordoba" encuentre "Córdoba". */
export const normalizeText = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

/** El mismo normalizado, pero en SQL (sin necesitar la extensión unaccent). */
const sqlNorm = (col: unknown) =>
  sql`translate(lower(${col}), 'áéíóúüñàèìòù', 'aeiouunaeiou')`;

export async function getFeaturedProfessionals(limit = 4): Promise<PublicProfessional[]> {
  if (!hasDatabase()) return DEMO.slice(0, limit);
  try {
    return await getDb()
      .select(publicColumns)
      .from(professionals)
      .where(and(publicWhere(), eq(professionals.isFeatured, true)))
      .orderBy(desc(professionals.updatedAt))
      .limit(limit);
  } catch (err) {
    // El Inicio no debe caerse si la base no responde: se muestra sin destacados y se registra el problema.
    console.error('[home] no se pudieron leer los destacados:', err);
    return [];
  }
}

export type SearchParams = {
  profesion?: string;
  especialidad?: string;
  edad?: string;
  corriente?: string;
  obra?: string;
  modalidad?: string; // 'PRESENCIAL' | 'ONLINE' (los que atienden "ambas" aparecen en los dos)
  zona?: string; // una o varias localidades separadas por coma: "Romang, Villa Ocampo"
  nombre?: string; // nombre o apellido
  consultorio?: string; // '1' = solo quienes cargaron la ubicación de su consultorio
  page?: number;
  pageSize?: number;
};

const has = (col: unknown, value: string) => sql`${col} @> ${JSON.stringify([value])}::jsonb`;

export async function searchProfessionals({
  profesion, especialidad, edad, corriente, obra, modalidad, zona, nombre, consultorio, page = 1, pageSize = 12,
}: SearchParams) {
  const zonas = parseZonas(zona).map(normalizeText);
  const nom = nombre ? normalizeText(nombre).trim() : '';

  if (!hasDatabase()) {
    const all = DEMO.filter(
      (p) =>
        (!profesion || p.profession === profesion) &&
        (!especialidad || p.specialties.includes(especialidad)) &&
        (!edad || p.ageGroups.includes(edad)) &&
        (!corriente || p.corrientes.includes(corriente)) &&
        (!obra || p.obrasSociales.includes(obra)) &&
        (!modalidad || p.modalidad === 'AMBAS' || p.modalidad === modalidad) &&
        (!nom || normalizeText(`${p.firstName} ${p.lastName}`).includes(nom)) &&
        (consultorio !== '1' || !!p.officeAddress || p.officeLat != null) &&
        (!zonas.length || zonas.some((z) => normalizeText(`${p.city} ${p.province}`).includes(z))),
    );
    return { items: all.slice((page - 1) * pageSize, page * pageSize), total: all.length, demo: true };
  }

  const likes = zonas.map((z) => `%${z.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
  const where = and(
    publicWhere(),
    profesion ? eq(professionals.profession, profesion) : undefined,
    especialidad ? has(professionals.specialties, especialidad) : undefined,
    edad ? has(professionals.ageGroups, edad) : undefined,
    corriente ? has(professionals.corrientes, corriente) : undefined,
    obra ? has(professionals.obrasSociales, obra) : undefined,
    modalidad ? inArray(professionals.modalidad, [modalidad, 'AMBAS']) : undefined,
    nom ? sql`${sqlNorm(sql`${professionals.firstName} || ' ' || ${professionals.lastName}`)} like ${`%${nom.replace(/[\\%_]/g, (c) => `\\${c}`)}%`}` : undefined,
    consultorio === '1' ? or(sql`${professionals.officeAddress} is not null`, sql`${professionals.officeLat} is not null`) : undefined,
    likes.length
      ? or(
          ...likes.flatMap((like) => [
            sql`${sqlNorm(professionals.city)} like ${like}`,
            sql`${sqlNorm(professionals.province)} like ${like}`,
          ]),
        )
      : undefined,
  );

  const db = getDb();
  const [items, [{ total }]] = await Promise.all([
    db
      .select(publicColumns)
      .from(professionals)
      .where(where)
      // Orden alfabético estable: no hay "mejor valorados" ni destacados primero en el directorio
      .orderBy(professionals.lastName, professionals.firstName)
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db.select({ total: sql<number>`count(*)::int` }).from(professionals).where(where),
  ]);
  return { items, total, demo: false };
}

/** Localidades para sugerir en el buscador: las de los perfiles publicados de Santa Fe + la lista de localidades de la provincia. */
export async function getLocalitySuggestions(): Promise<string[]> {
  let fromDb: string[] = [];
  if (hasDatabase()) {
    try {
      const rows = await getDb().selectDistinct({ city: professionals.city }).from(professionals).where(and(publicWhere(), eq(professionals.province, 'Santa Fe'))).limit(200);
      fromDb = rows.map((r) => r.city);
    } catch {
      /* si la base no responde, alcanza con la lista base */
    }
  }
  const seen = new Set<string>();
  return [...fromDb, ...LOCALITY_SUGGESTIONS]
    .filter((c) => {
      const k = normalizeText(c);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => a.localeCompare(b, 'es'));
}

/** Lo mínimo que necesita el mapa "profesionales cerca tuyo": datos públicos y la ubicación de la localidad. */
export type MapProfessional = {
  id: string;
  name: string;
  profession: string;
  city: string;
  address: string | null; // dirección del consultorio, si la cargó
  exact: boolean; // true = ubicación del consultorio; false = centro de la localidad
  lat: number;
  lng: number;
  link: string; // "Ver en Google Maps"
  whatsapp: string; // solo dígitos, listo para wa.me
  specialties: string[];
};

/** Profesionales publicados con ubicación conocida (la de su localidad). Los de localidades que no están en la lista no se muestran en el mapa. */
export async function getMapProfessionals(limit = 300): Promise<MapProfessional[]> {
  let rows: PublicProfessional[] = [];
  if (!hasDatabase()) rows = DEMO;
  else {
    try {
      rows = await getDb().select(publicColumns).from(professionals).where(publicWhere()).orderBy(desc(professionals.updatedAt)).limit(limit);
    } catch (err) {
      console.error('[home] no se pudo leer el mapa:', err);
      return [];
    }
  }
  const out: MapProfessional[] = [];
  for (const p of rows) {
    const loc = findLocality(p.city);
    const exact = p.officeLat != null && p.officeLng != null;
    if (!loc && !exact) continue;
    const lat = exact ? p.officeLat! : loc!.lat;
    const lng = exact ? p.officeLng! : loc!.lng;
    out.push({
      id: p.id, name: `${p.firstName} ${p.lastName}`, profession: p.profession, city: loc?.name ?? p.city,
      address: p.officeAddress, exact, lat, lng,
      link: officeLink({ address: p.officeAddress, mapsUrl: p.officeMapsUrl, lat: exact ? lat : null, lng: exact ? lng : null, city: p.city }) ?? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
      whatsapp: (p.whatsapp ?? p.phone).replace(/\D/g, ''), specialties: p.specialties.slice(0, 3),
    });
  }
  return out;
}

/**
 * Especialidades y corrientes que los profesionales agregaron a mano (no están en el catálogo),
 * para que también se puedan usar como filtro en el buscador.
 */
export async function getCustomOptions(): Promise<{ specialties: string[]; corrientes: string[] }> {
  const pick = (rows: { v: string }[], base: string[]) =>
    [...new Set(rows.map((r) => r.v))].filter((x) => !base.includes(x)).sort((a, b) => a.localeCompare(b, 'es'));
  if (!hasDatabase()) {
    const rows = (k: 'specialties' | 'corrientes') => DEMO.flatMap((p) => p[k]).map((v) => ({ v }));
    return { specialties: pick(rows('specialties'), ALL_SPECIALTIES), corrientes: pick(rows('corrientes'), ALL_APPROACHES) };
  }
  try {
    const db = getDb();
    const [sp, co] = await Promise.all([
      db.execute(sql`select distinct jsonb_array_elements_text(${professionals.specialties}) as v from ${professionals} where ${publicWhere()} limit 300`),
      db.execute(sql`select distinct jsonb_array_elements_text(${professionals.corrientes}) as v from ${professionals} where ${publicWhere()} limit 300`),
    ]);
    return {
      specialties: pick(sp.rows as { v: string }[], ALL_SPECIALTIES),
      corrientes: pick(co.rows as { v: string }[], ALL_APPROACHES),
    };
  } catch {
    return { specialties: [], corrientes: [] };
  }
}

/** slug legible y único: ana-perez-4821 */
export function makeSlug(firstName: string, lastName: string, license: string) {
  const base = normalizeText(`${firstName} ${lastName}`).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const tail = license.replace(/[^a-zA-Z0-9]/g, '').toLowerCase().slice(0, 8);
  return [base, tail, Math.random().toString(36).slice(2, 6)].filter(Boolean).join('-');
}
