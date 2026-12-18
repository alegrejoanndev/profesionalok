import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { BadgeCheck, MapPin, MessageCircle } from 'lucide-react';
import { HeroStamp } from '@/components/HeroStamp';
import { ProfessionalCard } from '@/components/ProfessionalCard';
import { Seal } from '@/components/Seal';
import { NearbyMap } from '@/components/NearbyMap';
import { SearchBar } from '@/components/SearchBar';
import { COLORS, type Tone } from '@/lib/colors';
import { getFeaturedProfessionals, getLocalitySuggestions, getMapProfessionals } from '@/lib/professionals';
import { trialMonths } from '@/lib/mercadopago';
import { CTA, SITE } from '@/lib/site';

// Re-genera el Home cada 60 s. El webhook además llama a revalidatePath('/') al dar de baja un perfil.
export const revalidate = 60;

const TONES: Tone[] = ['aqua', 'lime', 'lavender', 'mint'];

const VALUE_ITEMS: { icon: LucideIcon; seal: string; title: string; text: string }[] = [
  {
    icon: BadgeCheck,
    seal: COLORS.aqua,
    title: 'Matrícula verificada',
    text: 'Te conectamos con profesionales verificados mediante una plataforma accesible, transparente y confiable.',
  },
  {
    icon: MessageCircle,
    seal: COLORS.lime,
    title: 'Contacto directo',
    text: 'Te contactás directamente con el profesional que elegís, sin intermediarios ni comisiones.',
  },
  {
    icon: MapPin,
    seal: COLORS.lavender,
    title: 'Profesionales cerca tuyo',
    text: 'Compartí tu ubicación y te mostramos en Google Maps los profesionales más cercanos.',
  },
];

const stepsFor = (trial: number) => [
  { title: 'Completá tu perfil', text: 'Cargá tus datos profesionales, matrícula, especialidades, población que atendés y modalidad de trabajo.' },
  { title: 'Personalizá tu presentación', text: 'Agregá tu foto, tus redes sociales y la ubicación de tu consultorio si atendés presencialmente.' },
  {
    title: 'Activá tu membresía',
    text: trial > 0
      ? `Disfrutá ${trial === 1 ? 'del primer mes bonificado' : `de los primeros ${trial} meses bonificados`}. Luego, la membresía se renueva mensualmente mediante Mercado Pago.`
      : 'La membresía se renueva mensualmente mediante Mercado Pago.',
  },
];

const WHY: { title: string; text: string; tone: string }[] = [
  { title: 'Visibilidad', text: 'Llegá a personas que buscan profesionales en la región.', tone: 'bg-aqua' },
  { title: 'Identidad', text: 'Presentá tu formación, orientación y especialidades.', tone: 'bg-lime' },
  { title: 'Cercanía', text: 'Facilitá que encuentren tu consultorio.', tone: 'bg-lavender' },
  { title: 'Contacto directo', text: 'Recibí consultas por tus propios canales.', tone: 'bg-mint' },
];

export default async function HomePage() {
  const [featured, localities, mapPoints] = await Promise.all([getFeaturedProfessionals(4), getLocalitySuggestions(), getMapProfessionals()]);
  const trial = trialMonths();
  const STEPS = stepsFor(trial);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden">
        <Seal className="pointer-events-none absolute -right-44 -top-32 h-[380px] w-[380px] text-mint sm:-right-52 sm:-top-44 sm:h-[680px] sm:w-[680px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:pb-14 lg:pt-16">
          <div>
            <p className="font-serif text-xl italic text-ink-soft">{SITE.tagline}</p>
            <h1 className="mt-3 font-display text-[clamp(3.4rem,9.5vw,6.75rem)] leading-[.92] tracking-wide">
              Encontrá tu profesional de la salud mental.
            </h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft">
              Verificamos la matrícula de cada profesional antes de publicar su perfil.
            </p>
          </div>

          <HeroStamp />
        </div>

        {/* Buscador y filtros, a todo el ancho */}
        <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:pb-24">
          <SearchBar localities={localities} />
        </div>
      </section>

      {/* ───────── Profesionales destacados ───────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="destacados">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="destacados" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Profesionales destacados
          </h2>
          <Link
            href="/profesionales"
            className="text-sm font-semibold underline decoration-pink decoration-2 underline-offset-8 transition hover:decoration-4"
          >
            Ver todos los profesionales
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProfessionalCard key={p.id} p={p} tone={TONES[i % TONES.length]} />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-[28px] border border-dashed border-ink/25 p-8 text-ink-soft">
            Todavía no hay perfiles destacados. Si sos psicóloga o psicólogo,{' '}
            <Link href={CTA.href} className="font-semibold text-ink underline underline-offset-4">
              sumá el tuyo
            </Link>
            .
          </p>
        )}
      </section>

      {/* ───────── Propuesta de valor ───────── */}
      <section className="bg-mint" aria-labelledby="valor">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:py-24">
          <div>
            <h2 id="valor" className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Somos una red profesional regional que facilita el contacto entre quienes buscan atención psicológica y quienes puedan brindarla.
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-ink-soft">
              {SITE.name} conecta a las personas con profesionales matriculados de manera simple, rápida y segura.
            </p>
            <Link
              href="/quienes-somos"
              className="mt-6 inline-block text-sm font-semibold underline decoration-pink decoration-2 underline-offset-8 transition hover:decoration-4"
            >
              Conocé quiénes somos
            </Link>
          </div>

          <ul className="space-y-7">
            {VALUE_ITEMS.map(({ icon: Icon, seal, title, text }) => (
              <li key={title} className="group flex gap-5">
                <span className="relative grid h-16 w-16 shrink-0 place-items-center">
                  <Seal
                    className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:rotate-[18deg]"
                    fill={seal}
                  />
                  <Icon className="relative h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1 max-w-[52ch] leading-relaxed text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Mapa: profesionales cerca tuyo ───────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="cerca">
        <h2 id="cerca" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Profesionales cerca tuyo
        </h2>
        <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
          Compartí tu ubicación y te mostramos en Google Maps los profesionales más cercanos.
        </p>
        <NearbyMap points={mapPoints} mapsKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || undefined} />
      </section>

      {/* ───────── Por qué formar parte ───────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="por-que">
        <div className="max-w-[62ch]">
          <h2 id="por-que" className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Tu trabajo merece ser encontrado.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Cada profesional tiene una trayectoria, una formación y una manera particular de acompañar. {SITE.name} nace para
            dar visibilidad a ese trabajo y facilitar que quienes buscan atención psicológica puedan encontrar profesionales
            según sus necesidades.
          </p>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">
            Un perfil profesional para que puedan conocerte, saber cómo trabajás y contactarte directamente.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <li key={w.title} className={`rounded-[28px] p-6 ${w.tone}`}>
              <h3 className="text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 leading-relaxed">{w.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-[28px] border border-ink/10 bg-white p-6 sm:p-8">
          <div>
            <p className="text-xl font-semibold">¿Te sumás a la red?</p>
            <p className="mt-1 text-ink-soft">
              {trial > 0 ? `${trial === 1 ? 'Primer mes' : `Primeros ${trial} meses`} de membresía bonificado. ` : ''}Empezá hoy y formá parte de {SITE.name}.
            </p>
          </div>
          <Link
            href={CTA.href}
            className="inline-flex items-center gap-2 rounded-full bg-pink px-7 py-4 text-base font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-aqua active:translate-y-0"
          >
            {trial > 0 ? (trial === 1 ? 'Empezá tu mes gratis' : `Empezá tus ${trial} meses gratis`) : CTA.label}
          </Link>
        </div>
      </section>

      {/* ───────── Para profesionales ───────── */}
      <section className="bg-aqua" aria-labelledby="profesionales">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-20">
          <div>
            <h2 id="profesionales" className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Tu espacio profesional, en un solo lugar.
            </h2>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed">
              Sumate a {SITE.name} y dale mayor visibilidad a tu trabajo. Creá tu perfil para que las personas que buscan
              atención psicológica puedan conocerte y contactarte.
            </p>
            <p className="mt-4 max-w-[48ch] text-lg font-semibold leading-relaxed">
              {trial > 0 ? `¡Aprovechá ${trial === 1 ? 'el primer mes' : `los primeros ${trial} meses`} de la membresía gratis!` : 'Es una suscripción mensual con débito automático.'}
            </p>
            <Link
              href={CTA.href}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-pink px-7 py-4 text-base font-semibold text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-white active:translate-y-0"
            >
              {trial > 0 ? '¡Empezá la suscripción hoy!' : CTA.label}
            </Link>
            <p className="mt-4 text-sm">Libertad para cancelar cuando quieras.</p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">¿Cómo funciona?</h3>
            <ol className="space-y-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex items-center gap-4 rounded-[24px] bg-paper/70 p-4 pr-6">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center font-display text-2xl">
                    <Seal className="absolute inset-0 h-full w-full text-aqua" fill={COLORS.mint} />
                    <span className="relative">{i + 1}</span>
                  </span>
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="text-sm text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
