import type { Metadata } from 'next'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: 'Política de Privacidad — Candidato®',
  description: 'Política de privacidad y tratamiento de datos personales de Candidato®, conforme a la Ley 1581 de 2012.',
}

export default function PrivacidadPage() {
  return (
    <>
      <Nav />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '80px 24px 120px', fontFamily: 'var(--body)', color: 'var(--ink)', lineHeight: 1.75 }}>
        <h1 style={{ fontFamily: 'var(--head)', fontSize: 'clamp(1.8rem,4vw,2.4rem)', fontWeight: 800, letterSpacing: '-.03em', marginBottom: '.5rem' }}>
          Política de Privacidad
        </h1>
        <p style={{ fontSize: '.85rem', color: 'var(--ink-45)', marginBottom: '2.5rem' }}>
          Última actualización: octubre 2026
        </p>

        <Section title="1. Responsable del tratamiento">
          <p>
            <strong>Candidato SAS</strong> (en adelante &ldquo;Candidato&rdquo;), con domicilio en Cali, Colombia, es responsable del
            tratamiento de los datos personales recolectados a través de la plataforma <strong>candidato.com.co</strong> y
            sus servicios asociados.
          </p>
          <p>
            Contacto: <a href="mailto:hola@candidato.com.co" style={{ color: 'var(--forest)', fontWeight: 600 }}>hola@candidato.com.co</a>
          </p>
        </Section>

        <Section title="2. Marco legal">
          <p>
            Esta política se rige por la <strong>Ley 1581 de 2012</strong> (Protección de Datos Personales) y el
            Decreto 1377 de 2013, así como la normativa complementaria expedida por la Superintendencia de Industria y
            Comercio de Colombia.
          </p>
        </Section>

        <Section title="3. Datos que recolectamos">
          <ul style={{ paddingLeft: '1.4rem' }}>
            <li><strong>Candidatos:</strong> nombre, apellido, correo electrónico, teléfono, ciudad, área profesional, años de experiencia, pretensión salarial, habilidades, fotografía (opcional), hoja de vida (opcional).</li>
            <li><strong>Empresas:</strong> razón social, NIT, nombre de contacto, cargo, correo corporativo, teléfono, descripción de la empresa.</li>
            <li><strong>Datos técnicos:</strong> dirección IP, tipo de navegador, páginas visitadas, duración de la sesión (mediante cookies de análisis).</li>
          </ul>
        </Section>

        <Section title="4. Finalidades del tratamiento">
          <ul style={{ paddingLeft: '1.4rem' }}>
            <li>Prestar el servicio de matching inteligente entre candidatos y empresas.</li>
            <li>Enviar notificaciones sobre nuevas oportunidades laborales que coincidan con el perfil del candidato.</li>
            <li>Gestionar el proceso de preselección y comunicación entre candidatos y empresas.</li>
            <li>Mejorar la experiencia de usuario y el algoritmo de matching mediante análisis estadístico.</li>
            <li>Cumplir con obligaciones legales y fiscales.</li>
            <li>Enviar comunicaciones de marketing cuando el usuario haya dado su consentimiento explícito.</li>
          </ul>
        </Section>

        <Section title="5. Derechos del titular">
          <p>
            Conforme a la Ley 1581 de 2012, el titular de los datos tiene derecho a <strong>conocer, actualizar, rectificar
            y suprimir</strong> su información personal, así como a <strong>revocar la autorización</strong> para su
            tratamiento. Para ejercer estos derechos, envía un correo a{' '}
            <a href="mailto:hola@candidato.com.co" style={{ color: 'var(--forest)', fontWeight: 600 }}>hola@candidato.com.co</a>{' '}
            con el asunto <em>&ldquo;Ejercicio de derechos ARCO&rdquo;</em>. Daremos respuesta en un plazo máximo de 10 días hábiles.
          </p>
        </Section>

        <Section title="6. Transferencia de datos">
          <p>
            Candidato no vende ni cede datos personales a terceros con fines comerciales. Los datos pueden ser compartidos
            únicamente con:
          </p>
          <ul style={{ paddingLeft: '1.4rem' }}>
            <li><strong>Empresas usuarias:</strong> el perfil del candidato (nombre, área, experiencia, habilidades) se comparte con empresas cuando existe un match compatible y el candidato ha sido notificado.</li>
            <li><strong>Proveedores de tecnología:</strong> Supabase (base de datos), Resend (correo electrónico), MercadoPago (pagos), Netlify (infraestructura) — todos sujetos a sus propias políticas de privacidad y tratados bajo acuerdos de confidencialidad.</li>
          </ul>
        </Section>

        <Section title="7. Seguridad">
          <p>
            Implementamos medidas técnicas y organizativas razonables para proteger los datos personales contra acceso no
            autorizado, pérdida o destrucción: cifrado en tránsito (TLS 1.3), control de acceso por roles, auditoría de
            accesos y copias de seguridad periódicas.
          </p>
        </Section>

        <Section title="8. Cookies">
          <p>
            Utilizamos cookies técnicas (necesarias para el funcionamiento del servicio) y cookies de análisis
            (para medir el uso de la plataforma mediante estadísticas agregadas y anónimas). No utilizamos cookies
            de publicidad comportamental de terceros. Al continuar navegando en la plataforma, el usuario acepta
            el uso de cookies técnicas.
          </p>
        </Section>

        <Section title="9. Retención de datos">
          <p>
            Los datos personales se conservan mientras el usuario mantenga una cuenta activa en la plataforma y durante
            el período adicional exigido por la legislación tributaria y laboral colombiana (mínimo 5 años). Una vez
            solicitada la eliminación de la cuenta, los datos se anonimizarán o eliminarán en un plazo máximo de 30 días,
            salvo obligación legal de conservación.
          </p>
        </Section>

        <Section title="10. Cambios a esta política">
          <p>
            Candidato puede actualizar esta política en cualquier momento. Los cambios materiales se notificarán por
            correo electrónico a los usuarios registrados con al menos 15 días de anticipación. El uso continuado de la
            plataforma tras la fecha de vigencia implica la aceptación de la nueva política.
          </p>
        </Section>

        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--line)', fontSize: '.82rem', color: 'var(--ink-45)' }}>
          Para cualquier consulta sobre esta política, escríbenos a{' '}
          <a href="mailto:hola@candidato.com.co" style={{ color: 'var(--forest)' }}>hola@candidato.com.co</a>.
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
