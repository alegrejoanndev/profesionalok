'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useState, type FormEvent } from 'react';
import { Building2, ChevronDown, MapPin, Search, SlidersHorizontal, User } from 'lucide-react';
import { AGE_GROUPS, ALL_APPROACHES, ALL_SPECIALTIES, MODALITIES, OBRAS_SOCIALES } from '@/lib/catalog';

export type SearchFilters = {
  profesion?: string;
  especialidad?: string;
  edad?: string;
  corriente?: string;
  obra?: string;
  modalidad?: string;
  zona?: string;
  nombre?: string;
  consultorio?: string;
};

const select = 'w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-ink focus:ring-4 focus:ring-aqua/40';
const chip = 'inline-block rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium transition duration-200 hover:border-ink/40 peer-checked:border-ink peer-checked:bg-lime peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2';

function Chips({ name, value, options, onChange }: {
  name: string;
  value: string;
  options: { value: string; label: string; hint?: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o.value || 'all'} className="cursor-pointer">
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="peer sr-only" />
          <span title={o.hint || undefined} className={chip}>{o.label}</span>
        </label>
      ))}
    </div>
  );
}

export function SearchBar({
  initial = {},
  localities = [],
  extraSpecialties = [],
  extraApproaches = [],
}: {
  initial?: SearchFilters;
  localities?: string[];
  /** Especialidades y corrientes que los profesionales agregaron a mano (no están en el catálogo). */
  extraSpecialties?: string[];
  extraApproaches?: string[];
}) {
  const router = useRouter();
  const uid = useId();
  const [f, setF] = useState<Required<SearchFilters>>({
    profesion: initial.profesion ?? '',
    especialidad: initial.especialidad ?? '',
    edad: initial.edad ?? '',
    corriente: initial.corriente ?? '',
    obra: initial.obra ?? '',
    modalidad: initial.modalidad ?? '',
    zona: initial.zona ?? '',
    nombre: initial.nombre ?? '',
    consultorio: initial.consultorio ?? '',
  });
  // Las sugerencias de localidades (<datalist>) se agregan recién cuando la página ya cargó: son solo una ayuda
  // y así no participan de la hidratación (con muchas opciones causaban un aviso intermitente de React).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const specialtyOptions = [...ALL_SPECIALTIES, ...extraSpecialties.filter((x) => !ALL_SPECIALTIES.includes(x))];
  const approachOptions = [...ALL_APPROACHES, ...extraApproaches.filter((x) => !ALL_APPROACHES.includes(x))];
  // "Más filtros" arranca cerrado, salvo que ya haya algún filtro avanzado aplicado.
  const advancedActive = Boolean(initial.especialidad || initial.corriente || initial.obra || initial.consultorio);
  const [moreOpen, setMoreOpen] = useState(advancedActive);
  const advancedCount = [f.especialidad, f.corriente, f.obra, f.consultorio].filter((v) => v.trim()).length;
  const anyFilter = Object.values(f).some((v) => v.trim());

  const set = (patch: Partial<Required<SearchFilters>>) => setF((p) => ({ ...p, ...patch }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(f)) if (v.trim()) params.set(k, v.trim());
    router.push(`/profesionales${params.size ? `?${params}` : ''}`);
  }

  return (
    <form action="/profesionales" method="get" onSubmit={onSubmit} role="search" aria-label="Buscar psicólogos" className="space-y-6">
      <div>
        <p className="mb-2 px-2 text-base font-semibold">Comenzá tu búsqueda por localidad.</p>
        <div className="grid gap-2 rounded-[28px] border border-ink/10 bg-white p-2 shadow-[0_20px_50px_-30px_rgba(8,34,32,.55)] transition-shadow duration-300 focus-within:shadow-[0_24px_60px_-28px_rgba(8,34,32,.7)] md:grid-cols-[1.25fr_1fr_auto]">
          <label className="group flex items-center gap-3 rounded-[22px] px-4 py-2.5 transition hover:bg-mint/50 focus-within:bg-mint/50">
            <MapPin className="h-5 w-5 shrink-0 text-ink-soft" strokeWidth={1.75} />
            <span className="flex w-full flex-col">
              <span className="text-xs font-medium text-ink-soft">Localidad</span>
              <input
                type="text"
                name="zona"
                value={f.zona}
                onChange={(e) => set({ zona: e.target.value })}
                placeholder="Ej: Romang, Villa Ocampo"
                autoComplete="off"
                list={mounted ? `${uid}-localidades` : undefined}
                aria-describedby={`${uid}-zona-hint`}
                className="w-full bg-transparent py-0.5 text-base text-ink outline-none placeholder:text-ink-soft/70"
              />
              {mounted && (
                <datalist id={`${uid}-localidades`}>
                  {localities.map((l) => (
                    <option key={l} value={l} />
                  ))}
                </datalist>
              )}
            </span>
          </label>

          <label className="group flex items-center gap-3 rounded-[22px] px-4 py-2.5 transition hover:bg-mint/50 focus-within:bg-mint/50">
            <User className="h-5 w-5 shrink-0 text-ink-soft" strokeWidth={1.75} />
            <span className="flex w-full flex-col">
              <span className="text-xs font-medium text-ink-soft">Nombre o apellido</span>
              <input
                type="text"
                name="nombre"
                value={f.nombre}
                onChange={(e) => set({ nombre: e.target.value })}
                placeholder="Opcional"
                maxLength={60}
                autoComplete="off"
                className="w-full bg-transparent py-0.5 text-base text-ink outline-none placeholder:text-ink-soft/70"
              />
            </span>
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-[22px] bg-aqua px-8 py-4 text-base font-semibold text-ink transition duration-200 hover:bg-lime active:scale-[.98]"
          >
            <Search className="h-5 w-5" strokeWidth={2} />
            Buscar
          </button>
        </div>
        <p id={`${uid}-zona-hint`} className="mt-2 px-2 text-xs text-ink-soft">
          Podés buscar en varias localidades a la vez, separadas por coma.
        </p>
      </div>

      {/* Filtros principales, siempre a la vista */}
      <div className="grid gap-x-8 gap-y-6 rounded-[28px] bg-mint/50 p-5 sm:p-7 lg:grid-cols-2">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">¿Para quién buscás atención?</legend>
          <Chips name="edad" value={f.edad} onChange={(v) => set({ edad: v })} options={[{ value: '', label: 'Todas las edades' }, ...AGE_GROUPS.map((a) => ({ value: a.value, label: a.label, hint: a.hint }))]} />
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Modalidad de atención</legend>
          <Chips
            name="modalidad"
            value={f.modalidad}
            onChange={(v) => set({ modalidad: v })}
            options={[{ value: '', label: 'Presencial u online' }, ...MODALITIES.filter((m) => m.value !== 'AMBAS').map((m) => ({ value: m.value, label: m.label }))]}
          />
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-2">
          <button
            type="button"
            onClick={() => setMoreOpen((o) => !o)}
            aria-expanded={moreOpen}
            aria-controls={`${uid}-mas`}
            data-mas-filtros
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-2.5 text-sm font-semibold transition hover:border-ink"
          >
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
            Más filtros{advancedCount > 0 ? ` (${advancedCount})` : ''}
            <ChevronDown className={`h-4 w-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
          </button>
          {anyFilter && (
            <button
              type="button"
              onClick={() => setF({ profesion: '', especialidad: '', edad: '', corriente: '', obra: '', modalidad: '', zona: '', nombre: '', consultorio: '' })}
              className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-8"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Filtros avanzados: especialidades, orientación, obra social y consultorio */}
        <div id={`${uid}-mas`} className={`gap-x-8 gap-y-6 lg:col-span-2 lg:grid-cols-2 ${moreOpen ? 'grid' : 'hidden'}`}>
          <fieldset className="lg:col-span-2">
            <legend className="mb-2 text-sm font-semibold">Especialidad</legend>
            <Chips name="especialidad" value={f.especialidad} onChange={(v) => set({ especialidad: v })} options={[{ value: '', label: 'Todas' }, ...specialtyOptions.map((s) => ({ value: s, label: s }))]} />
          </fieldset>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Orientación psicológica</span>
            <select name="corriente" value={f.corriente} onChange={(e) => set({ corriente: e.target.value })} className={select}>
              <option value="">Todas</option>
              {approachOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Obra social o prepaga</span>
            <select name="obra" value={f.obra} onChange={(e) => set({ obra: e.target.value })} className={select}>
              <option value="">Todas</option>
              {OBRAS_SOCIALES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>

          <label className="inline-flex cursor-pointer items-center gap-3 lg:col-span-2">
            <input
              type="checkbox"
              name="consultorio"
              value="1"
              checked={f.consultorio === '1'}
              onChange={(e) => set({ consultorio: e.target.checked ? '1' : '' })}
              className="h-5 w-5 rounded border-ink/30 accent-[#04E1CD]"
            />
            <span className="inline-flex items-center gap-2 text-sm font-medium">
              <Building2 className="h-4 w-4" strokeWidth={1.75} /> Solo quienes cargaron la ubicación de su consultorio
            </span>
          </label>
        </div>
      </div>
    </form>
  );
}
