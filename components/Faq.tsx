import { SITE } from '@/lib/site';

type Faq = { q: string; a: string };
const NAME = SITE.name;

/** Preguntas frecuentes (redactadas a partir de los términos y de la política de privacidad). */
export const FAQ_PEOPLE: Faq[] = [
  {
    q: `¿Qué es ${NAME}?`,
    a: `Somos una red profesional regional que facilita el contacto entre quienes buscan atención psicológica y quienes puedan brindarla. Reunimos a profesionales de la salud mental matriculados: cada persona elige a quién contactar.`,
  },
  {
    q: '¿Tiene costo buscar y contactar a un profesional?',
    a: 'No. Te contactás directamente con el profesional que elegís, sin intermediarios ni comisiones. Los honorarios los acordás con cada profesional.',
  },
  {
    q: '¿Puedo sacar un turno desde el sitio?',
    a: `No. ${NAME} es un espacio de difusión: no concerta ni cobra turnos ni brinda atención. La consulta ocurre fuera del sitio, por WhatsApp o por el medio que el profesional ofrezca.`,
  },
  {
    q: '¿Cómo sé que el profesional está matriculado?',
    a: 'Cada perfil tiene su matrícula verificada. Las matrículas de Santa Fe se verifican con la lista de matriculados del Colegio de Psicólogos de la Provincia de Santa Fe antes de publicar el perfil; las de otras provincias las verifica una persona del equipo. Aun así, cada profesional es responsable de mantener su matrícula vigente.',
  },
  {
    q: '¿Cómo funciona el mapa de profesionales cercanos?',
    a: 'Si tocás “Usar mi ubicación”, tu navegador te pide permiso y calculamos qué profesionales están más cerca. Tu ubicación se usa solo en tu navegador: no la guardamos ni la enviamos. También podés elegir tu localidad de una lista.',
  },
  {
    q: '¿Guardan información sobre mi salud?',
    a: `No. ${NAME} no pide ni guarda información sobre la salud de quienes lo visitan. Si nos escribís por el formulario de contacto, solo guardamos tu nombre, tu email y el mensaje, para responderte.`,
  },
  {
    q: '¿Es un servicio de emergencias?',
    a: 'No. Ante una urgencia médica, comunicate con el sistema de emergencias de tu zona.',
  },
  {
    q: '¿Hay profesionales de otras provincias?',
    a: 'Por ahora la red muestra profesionales que atienden en localidades de la provincia de Santa Fe.',
  },
];

export const FAQ_PROS: Faq[] = [
  {
    q: '¿Cómo sumo mi perfil?',
    a: 'En tres pasos: tus datos (matrícula, especialidades, edades que atendés y modalidad), tu foto y tus redes, y tu suscripción mensual. La matrícula se verifica antes del pago.',
  },
  {
    q: '¿Cuánto cuesta y cómo funciona el mes gratis?',
    a: `La suscripción es mensual, con débito automático a través de Mercado Pago, que te informa el valor al momento de suscribirte. La primera suscripción incluye 30 días corridos de prueba gratuita, por única vez: durante la prueba no se cobra nada y el primer débito se produce al finalizar. Si cancelás antes de que termine, no se te cobra.`,
  },
  {
    q: '¿Tengo que subir mi título?',
    a: 'No. Solo verificamos tu matrícula. La foto de perfil es opcional: si no subís una, mostramos el logo de la plataforma.',
  },
  {
    q: '¿Qué pasa si no tengo matrícula de Santa Fe?',
    a: 'El alta continúa y una persona del equipo verifica tu matrícula antes de publicar el perfil. Para aparecer en el directorio tenés que atender en una localidad de Santa Fe.',
  },
  {
    q: '¿Qué pasa si un cobro es rechazado?',
    a: 'Tu perfil se oculta de la red de inmediato y te avisamos al email registrado. Mercado Pago reintenta el cobro durante un período limitado: si se aprueba, el perfil vuelve a publicarse. Si todos los reintentos fallan, la suscripción se cancela y podés volver a suscribirte desde el enlace que recibís por email.',
  },
  {
    q: '¿Cómo cancelo mi suscripción?',
    a: `En cualquier momento, desde tu cuenta de Mercado Pago o escribiendo a ${SITE.contactEmail}. La cancelación detiene los cobros futuros y tu perfil sigue visible hasta que termine el período ya abonado o bonificado.`,
  },
  {
    q: '¿Qué datos míos se muestran en el perfil?',
    a: 'De tus datos personales, solo se muestran tu nombre completo, tu lugar de trabajo (localidad y, si la cargás, la dirección del consultorio), tus redes (incluido WhatsApp), tu número de matrícula y tu foto. Además, la información profesional que completes: especialidades, orientación, edades que atendés, modalidad y obras sociales. Tu correo no se muestra, y tu DNI se usa solo para verificar la matrícula y no se almacena.',
  },
  {
    q: '¿Puedo agregar mis redes sociales?',
    a: 'Sí: WhatsApp, Instagram, Facebook y LinkedIn son opcionales. Podés escribir el enlace o solo tu usuario.',
  },
  {
    q: '¿Qué contenido está prohibido?',
    a: 'Publicar información engañosa, ofrecer tratamientos prohibidos o promesas de resultados garantizados, o cualquier contenido contrario a las normas de ética de tu profesión.',
  },
];


export function FaqGroup({ title, items }: { title: string; items: Faq[] }) {
  return (
    <section className="mb-12">
      <h3 className="mb-4 text-xl font-semibold">{title}</h3>
      <div className="divide-y divide-ink/10 rounded-[24px] border border-ink/10 bg-white">
        {items.map((f) => (
          <details key={f.q} className="group px-5 py-4 sm:px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              <span>{f.q}</span>
              <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-lg leading-none transition-transform duration-200 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

