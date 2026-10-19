import type { Metadata } from 'next'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: 'Términos y Condiciones — Candidato®',
  description: 'Términos y condiciones de uso de la plataforma Candidato®.',
}

export default function TerminosPage() {
  return (
    <>
      <Nav />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '80px 24px 120px', fontFamily: 'var(--body)', color: 'var(--ink)', lineHeight: 1.75 }}>
        <h1 style={{ fontFamily: 'var(--head)', fontSize: 'clamp(1.8rem,4vw,2.4rem)', fontWeight: 800, letterSpacing: '-.03em', marginBottom: '.5rem' }}>
          Términos y Condiciones
        </h1>
        <p style={{ fontSize: '.85rem', color: 'var(--ink-45)', marginBottom: '2.5rem' }}>
          Última actualización: octubre 2026
        </p>

        <Section title="1. Aceptación">
          <p>
            Al registrarse o utilizar la plataforma <strong>candidato.com.co</strong> (en adelante &ldquo;la Plataforma&rdquo;),
            el usuario acepta íntegramente estos Términos y Condiciones. Si no está de acuerdo con alguna de sus
            disposiciones, debe abstenerse de usar la Plataforma.
          </p>
        </Section>

        <Section title="2. El servicio">
          <p>
            Candidato es una plataforma de <strong>matching inteligente de talento</strong> que conecta candidatos
            laborales con empresas mediante un algoritmo de compatibilidad. El servicio incluye:
          </p>
          <ul style={{ paddingLeft: '1.4rem' }}>
            <li>Creación y gestión del perfil profesional del candidato.</li>
            <li>Envío de oportunidades laborales compatibles por correo electrónico.</li>
            <li>Publicación de vacantes por parte de empresas (planes pagos y gratuitos).</li>
            <li>Servicio de preselección asistida por IA para empresas (planes premium).</li>
          </ul>
        </Section>

        <Section title="3. Registro y cuenta">
          <p>
            Para acceder al servicio es necesario registrarse con un correo electrónico válido. El usuario es
            responsable de mantener la confidencialidad de sus credenciales y de toda actividad realizada desde su
            cuenta. Candidato se reserva el derecho de suspender o eliminar cuentas que incumplan estos Términos.
          </p>
        </Section>

        <Section title="4. Uso aceptable">
          <p>Está <strong>prohibido</strong>:</p>
          <ul style={{ paddingLeft: '1.4rem' }}>
            <li>Publicar información falsa, engañosa o fraudulenta.</li>
            <li>Usar la Plataforma para enviar comunicaciones no solicitadas (spam).</li>
            <li>Acceder o intentar acceder a cuentas de otros usuarios sin autorización.</li>
            <li>Extraer datos de la Plataforma de forma automatizada (scraping) sin consentimiento escrito.</li>
            <li>Publicar vacantes que incumplan la legislación laboral colombiana.</li>
          </ul>
        </Section>

        <Section title="5. Planes y pagos">
          <p>
            Las empresas pueden adquirir planes de publicación de vacantes o servicios de preselección mediante
            pago electrónico procesado por <strong>MercadoPago</strong>. Los precios se expresan en pesos colombianos
            (COP) e incluyen IVA cuando aplique. Los pagos son no reembolsables salvo defecto imputable a Candidato.
            Las facturas electrónicas se emiten conforme a la normativa DIAN.
          </p>
        </Section>

        <Section title="6. Propiedad intelectual">
          <p>
            Todo el contenido de la Plataforma (diseño, algoritmos, textos, marcas, logotipos) es propiedad
            exclusiva de Candidato SAS o sus licenciantes y está protegido por la legislación colombiana e
            internacional de propiedad intelectual. El usuario no adquiere ningún derecho sobre dichos contenidos
            salvo la licencia de uso personal, intransferible y no exclusiva necesaria para utilizar el servicio.
          </p>
        </Section>

        <Section title="7. Limitación de responsabilidad">
          <p>
            Candidato actúa como intermediario tecnológico entre candidatos y empresas. No garantiza la
            contratación efectiva ni la idoneidad de los candidatos o las vacantes. En ningún caso la
            responsabilidad de Candidato por daños derivados del uso de la Plataforma superará el valor pagado
            por el usuario en los últimos 30 días.
          </p>
        </Section>

        <Section title="8. Modificaciones al servicio">
          <p>
            Candidato puede modificar, suspender o descontinuar cualquier funcionalidad de la Plataforma en
            cualquier momento, con aviso previo de al menos 15 días cuando el cambio afecte funcionalidades pagadas.
          </p>
        </Section>

        <Section title="9. Ley aplicable y jurisdicción">
          <p>
            Estos Términos se rigen por las leyes de la República de Colombia. Cualquier controversia se resolverá
            ante los jueces y tribunales competentes de la ciudad de <strong>Cali, Colombia</strong>, renunciando
            expresamente a cualquier otro fuero.
          </p>
        </Section>

        <Section title="10. Contacto">
          <p>
            Para consultas sobre estos Términos:{' '}
            <a href="mailto:hola@candidato.com.co" style={{ color: 'var(--forest)', fontWeight: 600 }}>
              hola@candidato.com.co
            </a>
          </p>
        </Section>

        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--line)', fontSize: '.82rem', color: 'var(--ink-45)' }}>
          Ver también nuestra{' '}
          <a href="/privacidad" style={{ color: 'var(--forest)' }}>Política de Privacidad</a>.
        </div>
      </main>
    </>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '2.2rem' }}>
      <h2 style={{ fontFamily: 'var(--head)', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-.02em', marginBottom: '.75rem', color: 'var(--ink)' }}>
        {title}
      </h2>
      <div style={{ fontSize: '.92rem', color: 'var(--ink)', display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
        {children}
      </div>
    </section>
  )
}
