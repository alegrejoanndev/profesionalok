import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CTA, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description: `${SITE.name} nace con una misión clara: conectar a las personas con profesionales matriculados de manera simple, rápida y segura.`,
};

export default function QuienesSomosPage() {
  return (
    <>
      <PageHeader title="Quiénes somos" tone="text-mint" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:py-16">
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            {SITE.name} nace con una misión clara, conectar a las personas con profesionales matriculados de manera simple,
            rápida y segura. Creemos que encontrar al profesional adecuado debe ser accesible. Por eso creamos un espacio
            donde distintos profesionales pueden darse a conocer y cada persona pueda elegir el acompañamiento que necesita.
          </p>
          <p>
            Nuestra plataforma reúne profesionales de la salud mental comprometidos con la atención personalizada,
            brindando servicios desde diferentes enfoques para que encuentres el que mejor se ajuste a tus necesidades.
          </p>
          <p className="font-serif text-2xl italic leading-snug text-ink">
            Somos una red que facilita el contacto entre quienes buscan atención psicológica y quienes puedan brindarla.
          </p>
          <p>
            Impulsamos el crecimiento de los profesionales locales y facilitamos el acceso a sus servicios. Nuestra misión
            es conectar personas con profesionales certificados mediante una plataforma accesible, transparente y confiable.
          </p>
        </div>

        <aside className="h-fit rounded-[28px] bg-mint p-7">
          <h2 className="text-lg font-semibold">¿Querés encontrar a alguien?</h2>
          <p className="mt-2 text-ink-soft">Buscá por localidad, edad o especialidad, o mirá quiénes están más cerca tuyo.</p>
          <Link href="/profesionales" className="mt-4 inline-block text-sm font-semibold underline decoration-pink decoration-2 underline-offset-8 transition hover:decoration-4">
            Ver el directorio
          </Link>
          <h2 className="mt-8 text-lg font-semibold">¿Sos profesional?</h2>
          <p className="mt-2 text-ink-soft">Sumá tu perfil y dejá que te encuentren.</p>
          <Link
            href={CTA.href}
            className="mt-4 inline-flex items-center rounded-full bg-pink px-6 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            {CTA.label}
          </Link>
        </aside>
      </div>
    </>
  );
}
