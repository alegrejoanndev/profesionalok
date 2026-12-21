import type { Metadata } from 'next';
import Link from 'next/link';
import { FAQ_PEOPLE, FAQ_PROS, FaqGroup } from '@/components/Faq';
import { PageHeader } from '@/components/PageHeader';
import { CTA, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: `Respuestas a las dudas más comunes de quienes buscan un profesional y de quienes quieren sumarse a ${SITE.name}.`,
};

export default function PreguntasFrecuentesPage() {
  return (
    <>
      <PageHeader title="Preguntas frecuentes" intro="Encontrá respuestas a tus dudas." tone="text-lime" />

      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
        <FaqGroup title="Si buscás un profesional" items={FAQ_PEOPLE} />
        <FaqGroup title="Si sos profesional" items={FAQ_PROS} />

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[28px] bg-mint p-6">
          <p className="text-ink-soft">¿No encontraste tu respuesta?</p>
          <Link href="/quienes-somos#contacto" className="font-semibold text-ink underline decoration-pink decoration-2 underline-offset-8">
            Escribinos
          </Link>
          <Link href={CTA.href} className="ml-auto inline-flex items-center rounded-full bg-pink px-6 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-white">
            {CTA.label}
          </Link>
        </div>
      </div>
    </>
  );
}
