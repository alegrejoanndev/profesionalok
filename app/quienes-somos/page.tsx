import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { PageHeader } from '@/components/PageHeader';
import { CTA, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description: `${SITE.name} nace con una misión clara: conectar a las personas con profesionales matriculados de manera simple, rápida y segura.`,
};

export default function QuienesSomosPage() {
  return (
    <>
      <PageHeader title="Quiénes somos" intro="Conocé nuestra propuesta." tone="text-mint" />

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          {/* ───── Quiénes somos ───── */}
        <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr]">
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
                Somos una red profesional regional que facilita el contacto entre quienes buscan atención psicológica y quienes puedan brindarla.
              </p>
              <p>
                Impulsamos el crecimiento de los profesionales locales y facilitamos el acceso a sus servicios. Nuestra misión
                es conectar personas con profesionales matriculados mediante una plataforma accesible, transparente y confiable.
              </p>
            </div>

            <aside className="h-fit rounded-[28px] bg-mint p-7">
              <h2 className="text-lg font-semibold">¿Querés encontrar a alguien?</h2>
              <p className="mt-2 text-ink-soft">Buscá por localidad, edad o especialidad, o mirá quiénes están más cerca tuyo.</p>
              <Link href="/profesionales" className="mt-4 inline-block text-sm font-semibold underline decoration-pink decoration-2 underline-offset-8 transition hover:decoration-4">
                Ver los profesionales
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


        {/* ───── Contacto (siempre visible) ───── */}
        <section id="contacto" aria-labelledby="contacto-titulo" className="mt-16 scroll-mt-24 border-t border-ink/10 pt-12 lg:mt-20">
          <h2 id="contacto-titulo" className="text-3xl font-semibold tracking-tight sm:text-4xl">Contacto</h2>
          <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
            Escribinos por dudas, soporte o consultas sobre tu suscripción.
          </p>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <ContactForm />
            <aside className="h-fit rounded-[28px] bg-mint p-7">
              <h3 className="text-lg font-semibold">Antes de escribir</h3>
              <ul className="mt-3 space-y-3 text-ink-soft">
                <li>Si buscás atención psicológica, contactá directamente al profesional desde su perfil.</li>
                <li>Si sos profesional y tu perfil no aparece, revisá tu mail: te avisamos si falló un cobro.</li>
                <li>Para urgencias médicas, llamá al servicio de emergencias de tu zona. Este sitio no brinda atención de salud.</li>
              </ul>
              <p className="mt-5 text-sm">
                También podés escribirnos a{' '}
                <a href={`mailto:${SITE.contactEmail}`} className="font-semibold underline underline-offset-4">{SITE.contactEmail}</a>.
              </p>
              <p className="mt-3 text-sm">
                O comunicarte por teléfono o WhatsApp al{' '}
                <a href={`tel:+54${SITE.phone}`} className="font-semibold underline underline-offset-4">{SITE.phoneDisplay}</a>
                {' '}(<a href={SITE.phoneWhatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">abrir WhatsApp</a>).
              </p>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}
