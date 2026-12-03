import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { LEGAL, SITE, TERMS_UPDATED, TERMS_VERSION } from '@/lib/site';

export const metadata: Metadata = { title: 'Términos y condiciones, privacidad y preguntas frecuentes' };

type Block = { p: string } | { list: string[] } | { h: string };
type Section = { id: string; title: string; blocks: Block[] };
type Faq = { q: string; a: string };

const NAME = SITE.name;

/** I. TÉRMINOS Y CONDICIONES */
const TERMS: Section[] = [
  {
    id: 'quienes-somos',
    title: '1. Quiénes somos',
    blocks: [
      {
        p: `${NAME} (${SITE.domain}) es un directorio en línea que permite a profesionales de la salud publicar su perfil y a las personas encontrarlos y contactarlos. El sitio es operado por ${LEGAL.operator}, CUIT ${LEGAL.cuit}, con domicilio en ${LEGAL.address}, República Argentina.`,
      },
    ],
  },
  {
    id: 'servicio',
    title: '2. Qué servicio brindamos. Servicios no incluidos.',
    blocks: [
      {
        p: `“${NAME}” es un espacio de difusión. Es un DIRECTORIO el que se define como el entorno digital, sitio web y/o aplicación provisto por ${NAME}, cuyo objeto exclusivo es indexar, organizar y poner a disposición del público información de contacto, perfil académico y áreas de especialidad de profesionales de la salud mental debidamente matriculados. ${NAME} opera únicamente como un catálogo informativo publicitario e intermediario de visualización en línea.`,
      },
      {
        p: `En ningún caso ${NAME} presta, comercializa, supervisa ni garantiza servicios médicos, psicoterapéuticos o de atención en salud mental, no brinda diagnósticos ni tratamientos, no concerta ni cobra turnos, ni sustituye la relación profesional, ética y contractual que se constituya de forma directa entre el Usuario/Paciente y el Profesional anunciado.`,
      },
      { p: 'Cada profesional es el único responsable de la atención que brinda, de sus honorarios y de mantener vigente su matrícula.' },
      { p: 'El sitio no es un servicio de emergencias. Ante una urgencia médica, comuníquese con el sistema de emergencias de tu zona.' },
    ],
  },
  {
    id: 'registro',
    title: '3. Registro y verificación de profesionales',
    blocks: [
      {
        p: 'Para publicar un perfil, el profesional debe completar el formulario con datos verdaderos. Declara bajo su responsabilidad que la matrícula informada es propia y se encuentra vigente.',
      },
      {
        p: 'Para verificar la habilitación, consultamos la matrícula contra la lista de matriculados del Colegio de Psicólogos de la Provincia de Santa Fe y comparamos nombre y número de matrícula. Esta verificación se hace ANTES del pago: si una matrícula de Santa Fe no figura o no coincide, no se habilita el pago ni se crea la suscripción, y la persona puede corregir sus datos o darse de baja. Las matrículas de otras provincias no se pueden consultar automáticamente: el alta continúa y una persona del equipo verifica la matrícula antes de publicar el perfil.',
      },
      {
        p: 'Podemos rechazar, suspender o eliminar un perfil cuando no se pueda verificar la habilitación profesional, cuando el registro oficial informe que la matrícula ya no está habilitada, cuando la información sea falsa o engañosa, o ante incumplimientos de estos términos. Revisamos las matrículas aprobadas.',
      },
      {
        p: 'Esta página y sus componentes se ofrecen únicamente con fines informativos; esta página no se hace responsable de la exactitud, utilidad o disponibilidad de cualquier información que se transmita o ponga a disposición a través de la misma; no será responsable por cualquier error u omisión en dicha información.',
      },
    ],
  },
  {
    id: 'suscripcion',
    title: '4. Suscripción y pagos.',
    blocks: [
      {
        p: `La publicación del perfil requiere una suscripción mensual de ${LEGAL.price} pesos argentinos ${LEGAL.taxes}, que se cobra por débito automático a través de Mercado Pago. Al suscribirse, el profesional autoriza ese débito recurrente hasta que cancele la suscripción.`,
      },
      {
        p: 'La primera suscripción de cada profesional incluye 30 días corridos de prueba gratuita. Durante la prueba no se realiza ningún cobro; el primer débito se produce al finalizar. Si el profesional cancela la suscripción antes de que termine la prueba, no se le cobra. La prueba se otorga por única vez a cada profesional.',
      },
      { p: 'Quien vuelve a suscribirse después de cancelar o de una baja por falta de pago no recibe una nueva prueba.' },
      { h: 'Falta de pago y suspensión del perfil' },
      {
        p: `La falta de pago de la suscripción —ya sea por retraso, por fondos insuficientes, por tarjeta vencida o por cualquier otro rechazo del medio de pago— habilita a ${NAME} a suspender el perfil profesional, que deja de mostrarse en el directorio hasta que el pago se regularice.`,
      },
      {
        p: 'Si un cobro mensual es rechazado (por ejemplo, por fondos insuficientes o tarjeta vencida), el perfil se oculta del directorio de inmediato y se avisa al email registrado. Mercado Pago reintenta el cobro automáticamente durante un período limitado; si alguno de los reintentos se aprueba, el perfil vuelve a publicarse. Si todos los reintentos fallan, la suscripción se cancela y el profesional puede volver a suscribirse desde el enlace que recibe por email.',
      },
      {
        p: 'El profesional puede cancelar su suscripción en cualquier momento desde su cuenta de Mercado Pago. La cancelación detiene los cobros futuros y oculta el perfil.',
      },
      { p: 'Los datos de la tarjeta o cuenta de pago los procesa Mercado Pago. Este sitio no los recibe ni los almacena.' },
      { h: 'Cancelación de la suscripción' },
      {
        p: `El Profesional podrá cancelar su suscripción en ${NAME} en cualquier momento a través del panel de control de su cuenta o notificándolo mediante correo electrónico a ${SITE.contactEmail}.`,
      },
      {
        p: 'Efecto de la cancelación: La cancelación detendrá la renovación automática del siguiente ciclo de cobro. El Perfil Profesional permanecerá activo y visible en la Plataforma hasta la finalización del período previamente abonado (mensual), sin que ello genere derecho a devolución ni prorrateo del importe consumido.',
      },
    ],
  },
  {
    id: 'prohibiciones',
    title: '5. Prohibiciones',
    blocks: [
      {
        p: 'Está prohibido publicar información engañosa, ofrecer tratamientos prohibidos o promesas de resultados garantizados, o cualquier contenido contrario a las normas de ética de su profesión.',
      },
      {
        p: 'Está prohibido por el Código Penal de Argentina ejercer actos propios de una profesión que requiere una habilitación especial, sin tener el título o la autorización oficial.',
      },
    ],
  },
  {
    id: 'responsabilidad',
    title: '6. Limitación de responsabilidad',
    blocks: [
      {
        p: `${NAME} NO garantiza la cantidad de consultas que recibirá un perfil. NO responde por la calidad de la atención brindada por los profesionales, por los acuerdos entre estos y las personas que los consultan. NO responde por interrupciones del servicio profesional ajenas a su control.`,
      },
    ],
  },
  {
    id: 'modificacion',
    title: '7. Modificación',
    blocks: [
      {
        p: `${NAME} se reserva el derecho, a su entera discreción, de modificar el Sitio, los Servicios y estos Términos en cualquier momento y sin previo aviso. Si modificamos estos Términos, publicaremos la modificación en el Sitio o le notificaremos dicha modificación. También actualizaremos la fecha de "Última actualización" que aparece al inicio de estos Términos. Al continuar accediendo o utilizando el Sitio o los Servicios después de que hayamos publicado una modificación en el Sitio o le hayamos notificado dicha modificación, usted indica que acepta regirse por los Términos modificados. Si los Términos modificados no le resultan aceptables, su único recurso es dejar de utilizar el Sitio y los Servicios.`,
      },
    ],
  },
  {
    id: 'elegibilidad',
    title: '8. Elegibilidad',
    blocks: [
      {
        p: 'El Sitio y los Servicios están destinados exclusivamente a personas mayores de 13 años. Queda expresamente prohibido el acceso o uso del Sitio o los Servicios por parte de menores de 13 años. Al acceder o utilizar el Sitio o los Servicios, usted declara y garantiza que tiene 13 años o más.',
      },
    ],
  },
];

/** II. POLÍTICAS DE PRIVACIDAD */
const PRIVACY: Section[] = [
  {
    id: 'privacidad-datos',
    title: '1. Recopilación y Uso de sus Datos Personales',
    blocks: [
      { h: 'a. Datos Personales de los profesionales' },
      { p: 'Podemos solicitar información como:' },
      {
        list: [
          'Correo electrónico',
          'Nombre y apellido',
          'DNI, CUIT',
          'Dirección, Estado/Provincia, Código Postal, Ciudad',
          'Teléfono',
          'Profesión',
          'Especialidades',
          'Corrientes',
          'Rango etario que atiende',
          'Modalidad de Atención (online, presencial, ambas)',
          'Obras sociales',
          'Número de matrícula',
          'Fotografía (opcional)',
          'Redes sociales y WhatsApp (opcional)',
        ],
      },
      { p: 'Sólo los usa el equipo de ProfesionalesOk para verificar la habilitación y comunicarse con el profesional:' },
      { list: ['Correo electrónico'] },
      {
        p: 'Si se solicita, el DNI o CUIT se usa únicamente para consultar el padrón oficial de matrículas y no se almacena ni se muestra.',
      },
      { h: 'b. Datos de las personas que visitan el sitio' },
      {
        p: 'Sólo guardamos el nombre, el email y el mensaje que envían por el formulario de contacto, para responderlos. ProfesionalesOk no pide ni guarda información sobre la salud de quienes lo visitan.',
      },
      { p: 'La consulta con el profesional ocurre fuera del sitio, por Whatsapp o por el medio que el profesional ofrezca.' },
    ],
  },
  {
    id: 'privacidad-uso',
    title: '2. Datos de Uso',
    blocks: [{ p: 'Se recopilan automáticamente (IP, tipo/versión de navegador, páginas visitadas, fecha/hora, duración, identificadores de dispositivo).' }],
  },
  {
    id: 'privacidad-cookies',
    title: '3. Tecnologías de Seguimiento y Cookies',
    blocks: [{ p: 'Usamos Cookies y tecnologías similares para rastrear actividad y almacenar información.' }],
  },
  {
    id: 'privacidad-usos',
    title: '4. Uso de sus Datos Personales',
    blocks: [
      {
        list: [
          'Proveer y mantener el Servicio, incluido su monitoreo.',
          'Gestionar su Cuenta, registro y acceso.',
          'Ejecución de contratos de productos/servicios adquiridos.',
          'Contactarlo por medios electrónicos.',
          'Gestionar sus solicitudes.',
        ],
      },
    ],
  },
  {
    id: 'privacidad-retencion',
    title: '5. Retención de sus Datos Personales',
    blocks: [{ p: 'Conservamos datos solo el tiempo necesario para los fines descritos.' }],
  },
  {
    id: 'privacidad-divulgacion',
    title: '6. Divulgación de sus Datos Personales',
    blocks: [
      { h: 'Transacciones Comerciales' },
      { p: 'En fusiones, adquisiciones o ventas de activos, sus datos pueden transferirse.' },
      { h: 'Cumplimiento de la Ley' },
      { p: 'Podemos divulgar datos si la ley lo exige o ante requerimientos de autoridades.' },
    ],
  },
  {
    id: 'privacidad-seguridad',
    title: '7. Seguridad de su información',
    blocks: [
      {
        p: 'Tomamos medidas para garantizar que su información se trate de forma segura y de acuerdo con esta Política de Privacidad. Lamentablemente, ningún sistema es 100% seguro, y no podemos garantizar la seguridad de la información que nos proporcione. Hemos implementado las medidas de seguridad necesarias para proteger su información personal. En la medida en que lo permita la ley aplicable, no nos hacemos responsables de la divulgación no autorizada.',
      },
      {
        p: 'Al utilizar nuestros Servicios o proporcionarnos información personal, usted acepta que podamos comunicarnos con usted electrónicamente sobre cuestiones de seguridad, privacidad y administrativas relacionadas con su uso de nuestros Servicios. Si detectamos una brecha de seguridad en nuestro sistema, intentaremos notificarle electrónicamente mediante un aviso por correo electrónico.',
      },
    ],
  },
  {
    id: 'privacidad-contacto',
    title: '8. Contáctenos',
    blocks: [{ p: `Correo: ${SITE.contactEmail}` }],
  },
];

/** PREGUNTAS FRECUENTES (redactadas a partir de los términos y de la política de privacidad). */
const FAQ_PEOPLE: Faq[] = [
  {
    q: `¿Qué es ${NAME}?`,
    a: `Somos una red que facilita el contacto entre quienes buscan atención psicológica y quienes puedan brindarla. Es un directorio en línea de profesionales de la salud mental matriculados: cada persona elige a quién contactar.`,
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
    a: 'Por ahora el directorio muestra profesionales que atienden en localidades de la provincia de Santa Fe.',
  },
];

const FAQ_PROS: Faq[] = [
  {
    q: '¿Cómo sumo mi perfil?',
    a: 'En tres pasos: tus datos (matrícula, especialidades, edades que atendés y modalidad), tu foto y tus redes, y tu suscripción mensual. La matrícula se verifica antes del pago.',
  },
  {
    q: '¿Cuánto cuesta y cómo funciona el mes gratis?',
    a: `La suscripción mensual es de ${LEGAL.price} pesos argentinos ${LEGAL.taxes}, con débito automático a través de Mercado Pago. La primera suscripción incluye 30 días corridos de prueba gratuita, por única vez: durante la prueba no se cobra nada y el primer débito se produce al finalizar. Si cancelás antes de que termine, no se te cobra.`,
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
    a: 'Tu perfil se oculta del directorio de inmediato y te avisamos al email registrado. Mercado Pago reintenta el cobro durante un período limitado: si se aprueba, el perfil vuelve a publicarse. Si todos los reintentos fallan, la suscripción se cancela y podés volver a suscribirte desde el enlace que recibís por email.',
  },
  {
    q: '¿Cómo cancelo mi suscripción?',
    a: `En cualquier momento, desde tu cuenta de Mercado Pago o escribiendo a ${SITE.contactEmail}. La cancelación detiene los cobros futuros.`,
  },
  {
    q: '¿Qué datos míos se muestran en el perfil?',
    a: 'Tu nombre, profesión, localidad, número de matrícula, especialidades, corrientes, edades que atendés, modalidad, obras sociales y, si los cargás, tu foto, tu WhatsApp y tus redes. Tu DNI o CUIT se usa solo para consultar el padrón oficial y no se almacena ni se muestra.',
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

const hasPlaceholders = [LEGAL.operator, LEGAL.cuit, LEGAL.address, LEGAL.taxes, LEGAL.price].some((x) => x.startsWith('['));

function Render({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        'h' in b ? (
          <h4 key={i} className="mt-6 text-base font-semibold">{b.h}</h4>
        ) : 'list' in b ? (
          <ul key={i} className="mt-3 list-disc space-y-1 pl-6 leading-relaxed text-ink-soft">
            {b.list.map((li) => <li key={li}>{li}</li>)}
          </ul>
        ) : (
          <p key={i} className="mt-3 leading-relaxed text-ink-soft">{b.p}</p>
        ),
      )}
    </>
  );
}

function Index({ sections }: { sections: Section[] }) {
  return (
    <ul className="mb-10 grid gap-x-8 gap-y-1 rounded-[24px] bg-mint/60 p-5 text-sm sm:grid-cols-2">
      {sections.map((s) => (
        <li key={s.id}><a href={`#${s.id}`} className="block py-1 font-medium transition hover:underline">{s.title}</a></li>
      ))}
    </ul>
  );
}

function FaqGroup({ title, items }: { title: string; items: Faq[] }) {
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

// Pestañas con radios (sin JavaScript): los tres <input> van primero y el resto reacciona con peer-checked.
const TAB = 'cursor-pointer select-none rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold transition duration-200 hover:border-ink/40';

export default function TerminosPage() {
  return (
    <>
      <PageHeader
        title="Términos y condiciones"
        intro={`Políticas de privacidad y preguntas frecuentes · Última actualización: ${TERMS_UPDATED} · Versión ${TERMS_VERSION}`}
        tone="text-lime"
      />
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        {hasPlaceholders && (
          <p role="note" className="mb-8 rounded-2xl bg-lime px-5 py-4 text-sm font-medium leading-relaxed">
            Faltan completar los datos entre corchetes (razón social, CUIT, domicilio, monto e impuestos): se cargan con las
            variables LEGAL_NAME, LEGAL_CUIT, LEGAL_ADDRESS, LEGAL_TAXES y MEMBERSHIP_PRICE_ARS antes de publicar el sitio.
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <input type="radio" name="tab-legal" id="tab-terminos" defaultChecked className="peer/t sr-only" aria-label="Términos y condiciones" />
          <input type="radio" name="tab-legal" id="tab-privacidad" className="peer/p sr-only" aria-label="Políticas de privacidad" />
          <input type="radio" name="tab-legal" id="tab-faq" className="peer/f sr-only" aria-label="Preguntas frecuentes" />

          <label htmlFor="tab-terminos" className={`${TAB} peer-checked/t:border-ink peer-checked/t:bg-lime peer-focus-visible/t:outline peer-focus-visible/t:outline-[3px] peer-focus-visible/t:outline-offset-2`}>
            Términos y condiciones
          </label>
          <label htmlFor="tab-privacidad" className={`${TAB} peer-checked/p:border-ink peer-checked/p:bg-lime peer-focus-visible/p:outline peer-focus-visible/p:outline-[3px] peer-focus-visible/p:outline-offset-2`}>
            Políticas de privacidad
          </label>
          <label htmlFor="tab-faq" className={`${TAB} peer-checked/f:border-ink peer-checked/f:bg-lime peer-focus-visible/f:outline peer-focus-visible/f:outline-[3px] peer-focus-visible/f:outline-offset-2`}>
            Preguntas frecuentes
          </label>

          {/* ───── Términos y condiciones ───── */}
          <div className="mt-8 hidden w-full max-w-[72ch] peer-checked/t:block">
            <p className="mb-8 leading-relaxed text-ink-soft">
              Al acceder y utilizar este servicio, usted acepta y accede a estar obligado por los términos y disposiciones.
              Asimismo, al utilizar nuestro servicio particulares, usted estará sujeto a toda regla o guía de uso
              correspondiente que se haya publicado para dicho servicio. Toda participación en este servicio constituirá la
              aceptación de estos Términos y Condiciones, y Políticas de Privacidad. Si no acepta cumplir con lo anterior,
              por favor, no lo utilice.
            </p>
            <Index sections={TERMS} />
            {TERMS.map((s) => (
              <section key={s.id} id={s.id} className="mb-10 scroll-mt-24">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <Render blocks={s.blocks} />
              </section>
            ))}
          </div>

          {/* ───── Políticas de privacidad ───── */}
          <div className="mt-8 hidden w-full max-w-[72ch] peer-checked/p:block">
            <p className="mb-8 leading-relaxed text-ink-soft">
              Esta Política de Privacidad describe nuestras políticas y procedimientos sobre la recopilación, uso y
              divulgación de su información cuando utiliza el Servicio, y le informa sobre sus derechos de privacidad y cómo
              la ley lo protege. Usamos sus datos personales para proporcionar y mejorar el Servicio. Al utilizar el
              Servicio, usted acepta la recopilación y el uso de información de acuerdo con esta Política de Privacidad.
            </p>
            <Index sections={PRIVACY} />
            {PRIVACY.map((s) => (
              <section key={s.id} id={s.id} className="mb-10 scroll-mt-24">
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <Render blocks={s.blocks} />
              </section>
            ))}
          </div>

          {/* ───── Preguntas frecuentes ───── */}
          <div className="mt-8 hidden w-full peer-checked/f:block">
            <FaqGroup title="Si buscás un profesional" items={FAQ_PEOPLE} />
            <FaqGroup title="Si sos profesional" items={FAQ_PROS} />
            <p className="text-sm text-ink-soft">
              ¿No encontraste tu respuesta? <Link href="/contacto" className="font-semibold text-ink underline underline-offset-4">Escribinos</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
