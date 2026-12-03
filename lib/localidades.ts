/**
 * Localidades de la provincia de Santa Fe con su ubicación aproximada (centro del pueblo o ciudad).
 * Sirven para: (1) sugerir localidades en el buscador y en el alta, y (2) ordenar los profesionales por cercanía en el mapa.
 * Fuente: GeoNames (localidades de más de ~1.000 habitantes) más algunas del norte provincial agregadas a mano.
 * Si falta una localidad, se puede escribir igual, pero ese perfil no aparece en el mapa hasta que se agregue acá.
 */
export const PROVINCIA = 'Santa Fe';

export const SANTA_FE_LOCALITIES: readonly (readonly [string, number, number])[] = [
  ['Armstrong', -32.78215, -61.60222],
  ['Arroyo Seco', -33.15489, -60.50863],
  ['Arrufó', -30.23281, -61.72862],
  ['Avellaneda', -29.11761, -59.65834],
  ['Bella Italia', -31.28182, -61.41092],
  ['Calchaquí', -29.88767, -60.28697],
  ['Capitán Bermúdez', -32.82262, -60.71852],
  ['Carcarañá', -32.85679, -61.15331],
  ['Casilda', -33.04417, -61.16806],
  ['Cañada de Gómez', -32.81636, -61.39493],
  ['Ceres', -29.881, -61.94504],
  ['Chañar Ladeado', -33.32524, -62.03831],
  ['Coronda', -31.97263, -60.91983],
  ['El Trébol', -32.2008, -61.7014],
  ['Esperanza', -31.4488, -60.93173],
  ['Firmat', -33.45937, -61.4832],
  ['Florencia', -28.03, -59.20],
  ['Fray Luis A. Beltrán', -32.79122, -60.72819],
  ['Funes', -32.91568, -60.80995],
  ['Gato Colorado', -28.02219, -61.18663],
  ['Gobernador Gálvez', -33.03016, -60.64045],
  ['Granadero Baigorria', -32.85683, -60.71754],
  ['Guadalupe Norte', -28.97, -59.57],
  ['Gálvez', -32.02927, -61.22103],
  ['Helvecia', -31.09834, -60.0883],
  ['Hersilia', -30.00447, -61.8408],
  ['Laguna Paiva', -31.30391, -60.65894],
  ['Las Parejas', -32.68478, -61.51637],
  ['Las Rosas', -32.47661, -61.58041],
  ['Las Toscas', -28.3529, -59.25795],
  ['Los Laureles', -29.36847, -59.73634],
  ['Malabrigo', -29.34636, -59.96957],
  ['Margarita', -29.70, -60.25],
  ['Melincué', -33.65847, -61.45459],
  ['Pérez', -32.99835, -60.76791],
  ['Rafaela', -31.25033, -61.4867],
  ['Reconquista', -29.15, -59.65],
  ['Recreo', -31.49076, -60.73299],
  ['Roldán', -32.89846, -60.90681],
  ['Romang', -29.50, -59.77],
  ['Rosario', -32.94682, -60.63932],
  ['Rufino', -34.26827, -62.71262],
  ['San Carlos Centro', -31.72864, -61.09192],
  ['San Cristóbal', -30.31053, -61.23724],
  ['San Javier', -30.57781, -59.9317],
  ['San Jorge', -31.89618, -61.85984],
  ['San Justo', -30.78913, -60.59189],
  ['San Lorenzo', -32.74341, -60.73613],
  ['Santa Fe', -31.64881, -60.70868],
  ['Santo Tomé', -31.66274, -60.7653],
  ['Sastre', -31.76762, -61.82887],
  ['Sunchales', -30.94404, -61.56148],
  ['Tacuarendí', -28.41265, -59.26],
  ['Tostado', -29.23202, -61.76917],
  ['Totoras', -32.5844, -61.16852],
  ['Venado Tuerto', -33.74556, -61.96885],
  ['Vera', -29.4593, -60.21261],
  ['Villa Ana', -28.47, -59.60],
  ['Villa Cañás', -34.00565, -61.60757],
  ['Villa Constitución', -33.22778, -60.3297],
  ['Villa Guillermina', -28.23, -59.43],
  ['Villa Mugueta', -33.31129, -61.05515],
  ['Villa Ocampo', -28.48752, -59.35515],
  ['Villa Trinidad', -30.21329, -61.87597],
];

/** Nombres para sugerir (ordenados). */
export const LOCALITY_NAMES: string[] = SANTA_FE_LOCALITIES.map(([n]) => n).sort((a, b) => a.localeCompare(b, 'es'));

/** Centro aproximado de la provincia, para mostrar el mapa antes de pedir la ubicación. */
export const SANTA_FE_CENTER = { lat: -30.6, lng: -60.9 };

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
const INDEX = new Map(SANTA_FE_LOCALITIES.map(([n, lat, lng]) => [norm(n), { name: n, lat, lng }]));

/** Busca una localidad por nombre (sin importar tildes ni mayúsculas). */
export function findLocality(name: string | null | undefined): { name: string; lat: number; lng: number } | null {
  return name ? INDEX.get(norm(name)) ?? null : null;
}

/** Distancia en línea recta entre dos puntos, en km. */
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (x: number) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
