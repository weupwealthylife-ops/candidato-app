'use client'

import { useState } from 'react'
import { useLang } from '@/lib/LangContext'

type ServiceTab = 'matching' | 'preseleccion'

// Precios de la propuesta de servicio (diciembre 2026). Valores en COP por vacante, vigencia de un mes.
const MATCHING_PLANS = [
  {
    qty: 1,
    price: '300.000',
    priceSuffix: { es: ' / vacante', en: ' / listing' },
    label: { es: 'Publicación y hojas de vida filtradas', en: 'Posting and screened resumes' },
    badge: { es: 'Primera vacante sin costo', en: 'First listing free' },
    features: {
      es: ['Publicación en nuestra comunidad', 'Envío de hojas de vida filtradas', 'Perfiles en 1 a 2 días hábiles', 'Vigencia de un mes', 'La primera vacante no tiene costo (una por empresa)'],
      en: ['Posting to our community', 'Delivery of screened resumes', 'Profiles in 1 to 2 business days', 'Valid for one month', 'First listing is free (one per company)'],
    },
    featured: true,
    cta: { es: 'Publicar vacante', en: 'Post a listing' },
    href: '/app',
  },
]

const PRESELECCION_FEATURES = {
  es: [
    'Contacto directo con los candidatos',
    'Verificación de referencias personales y laborales',
    'Revisión de antecedentes',
    'Pruebas técnicas',
    'Informe con los 3 a 5 mejores perfiles',
    'Vigencia de un mes',
  ],
  en: [
    'Direct contact with candidates',
    'Personal and work reference checks',
    'Background check',
    'Technical tests',
    'Report with the top 3 to 5 profiles',
    'Valid for one month',
  ],
}

const PRESELECCION_PLANS = [
  {
    qty: 1,
    price: '800.000',
    label: { es: '1 vacante', en: '1 listing' },
    badge: null,
    features: PRESELECCION_FEATURES,
    featured: false,
    cta: { es: 'Contratar servicio', en: 'Get started' },
    href: 'https://wa.me/573205046723?text=Hola%2C%20me%20interesa%20el%20servicio%20de%20Preselección%20para%201%20vacante%20en%20candidato.com.co',
  },
  {
    qty: 2,
    price: '1.200.000',
    label: { es: '2 vacantes', en: '2 listings' },
    badge: { es: 'Mejor valor', en: 'Best value' },
    features: PRESELECCION_FEATURES,
    featured: true,
    cta: { es: 'Contratar 2 vacantes', en: 'Get 2 listings' },
    href: 'https://wa.me/573205046723?text=Hola%2C%20me%20interesa%20el%20servicio%20de%20Preselección%20para%202%20vacantes%20en%20candidato.com.co',
  },
  {
    qty: 3,
    price: '2.000.000',
    label: { es: '3 vacantes', en: '3 listings' },
    badge: { es: 'Ahorrás $400.000', en: 'Save $400,000' },
    features: PRESELECCION_FEATURES,
    featured: false,
    cta: { es: 'Contratar 3 vacantes', en: 'Get 3 listings' },
    href: 'https://wa.me/573205046723?text=Hola%2C%20me%20interesa%20el%20servicio%20de%20Preselección%20para%203%20vacantes%20en%20candidato.com.co',
  },
]

export default function Pricing() {
  const { t, lang } = useLang()
  const [tab, setTab] = useState<ServiceTab>('matching')

  const plans = tab === 'matching' ? MATCHING_PLANS : PRESELECCION_PLANS

  return (
    <section id="pricing">
      <div className="pricing-head">
        <span className="sec-eye">{t('Para empresas', 'For companies')}</span>
        <h2 className="sec-h2">{t('Tu primera vacante no tiene costo.', 'Your first listing is free.')}</h2>
        <p className="sec-sub" style={{ margin: '.5rem auto 0' }}>
          {t(
            'Pagas por vacante, sin planes mensuales: hojas de vida filtradas por $300.000 o preselección completa desde $800.000.',
            'You pay per listing, no monthly plans: screened resumes for $300,000 or full pre-selection from $800,000.',
          )}
        </p>
      </div>

      {/* Service toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', background: 'rgba(27,59,62,.06)', borderRadius: 14, padding: 5, gap: 4 }}>
          <button
            onClick={() => setTab('matching')}
            style={{
              border: 'none', cursor: 'pointer', borderRadius: 10,
              padding: '10px 20px', fontSize: '.84rem', fontWeight: 700,
              fontFamily: 'inherit', transition: 'all .18s', whiteSpace: 'nowrap',
              minHeight: 44,
              background: tab === 'matching' ? 'var(--forest)' : 'transparent',
              color: tab === 'matching' ? 'white' : 'var(--ink-70)',
              boxShadow: tab === 'matching' ? '0 2px 8px rgba(27,59,62,.25)' : 'none',
            }}
          >
            {t('Hojas de vida filtradas', 'Screened resumes')}
          </button>
          <button
            onClick={() => setTab('preseleccion')}
            style={{
              border: 'none', cursor: 'pointer', borderRadius: 10,
              padding: '10px 20px', fontSize: '.84rem', fontWeight: 700,
              fontFamily: 'inherit', transition: 'all .18s', whiteSpace: 'nowrap',
              minHeight: 44,
              background: tab === 'preseleccion' ? 'var(--forest)' : 'transparent',
              color: tab === 'preseleccion' ? 'white' : 'var(--ink-70)',
              boxShadow: tab === 'preseleccion' ? '0 2px 8px rgba(27,59,62,.25)' : 'none',
            }}
          >
            {t('Preselección', 'Pre-selection')}
          </button>
        </div>
      </div>

      {/* Contextual info card — consistent structure for both tabs */}
      <div style={{ maxWidth: 900, margin: '0 auto 2rem' }}>
        {tab === 'matching' ? (
          /* Free tier card */
          <div style={{
            borderRadius: 18, padding: '1.6rem 2rem',
            background: 'linear-gradient(135deg, rgba(27,59,62,.04) 0%, rgba(27,59,62,.08) 100%)',
            border: '1.5px solid rgba(27,59,62,.18)',
            display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem', justifyContent: 'space-between',
          }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.55rem', marginBottom: '.55rem' }}>
                <span style={{ fontSize: '.63rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.12em', color: 'white', background: 'var(--forest)', borderRadius: 20, padding: '3px 10px' }}>
                  {t('Gratis', 'Free')}
                </span>
                <span style={{ fontFamily: 'var(--head)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--forest)', letterSpacing: '-.02em' }}>
                  {t('Vacante gratuita', 'Free listing')}
                </span>
              </div>
              <p style={{ fontSize: '.84rem', color: 'var(--ink-70)', margin: '0 0 .75rem', lineHeight: 1.6, maxWidth: 500 }}>
                {t(
                  'Publicá tu vacante en el feed público sin costo. Los candidatos pueden verla y postularse directamente.',
                  'Post your listing in the public feed at no cost. Candidates can view and apply directly.',
                )}
              </p>
              <div style={{ display: 'flex', gap: '1.1rem', flexWrap: 'wrap' }}>
                {[
                  t('✓ Feed público', '✓ Public feed'),
                  t('✓ Postulaciones directas', '✓ Direct applications'),
                  t('✓ Sin tarjeta', '✓ No card needed'),
                  t('✓ Sin límite de tiempo', '✓ No time limit'),
                ].map(f => (
                  <span key={f} style={{ fontSize: '.77rem', color: 'var(--forest)', fontWeight: 700 }}>{f}</span>
                ))}
              </div>
            </div>
            <a href="/app" style={{
              whiteSpace: 'nowrap', fontWeight: 700, fontSize: '.84rem',
              background: 'var(--forest)', color: 'white',
              borderRadius: 10, padding: '11px 22px', textDecoration: 'none',
              boxShadow: '0 2px 8px rgba(27,59,62,.2)',
              transition: 'opacity .15s',
            }}>
              {t('Publicar vacante gratis', 'Post free listing')}
            </a>
          </div>
        ) : (
          /* Preselección info card — forest colors */
          <div style={{
            borderRadius: 18, padding: '1.6rem 2rem',
            background: 'linear-gradient(135deg, rgba(27,59,62,.04) 0%, rgba(27,59,62,.09) 100%)',
            border: '1.5px solid rgba(27,59,62,.18)',
            display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem', justifyContent: 'space-between',
          }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.55rem', marginBottom: '.55rem' }}>
                <span style={{ fontSize: '.63rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.12em', color: 'white', background: 'var(--forest)', borderRadius: 20, padding: '3px 10px' }}>
                  {t('Servicio premium', 'Premium')}
                </span>
                <span style={{ fontFamily: 'var(--head)', fontWeight: 800, fontSize: '1.15rem', color: 'var(--forest)', letterSpacing: '-.02em' }}>
                  {t('Nosotros validamos, vos decidís.', 'We validate, you decide.')}
                </span>
              </div>
              <p style={{ fontSize: '.84rem', color: 'var(--ink-70)', margin: '0 0 .75rem', lineHeight: 1.6, maxWidth: 500 }}>
                {t(
                  'Nuestro equipo contacta a los candidatos, verifica referencias y antecedentes y aplica pruebas técnicas. Te entregamos los 3 a 5 mejores perfiles listos para entrevistar.',
                  'Our team contacts candidates, checks references and background, and runs technical tests. We deliver the top 3 to 5 profiles ready to interview.',
                )}
              </p>
              <div style={{ display: 'flex', gap: '1.1rem', flexWrap: 'wrap', marginBottom: '.7rem' }}>
                {[
                  t('✓ Validación completa', '✓ Full validation'),
                  t('✓ Top 3 a 5 candidatos', '✓ Top 3 to 5 candidates'),
                  t('✓ Pruebas técnicas', '✓ Technical tests'),
                  t('✓ Vigencia de un mes', '✓ Valid for one month'),
                ].map(f => (
                  <span key={f} style={{ fontSize: '.77rem', color: 'var(--forest)', fontWeight: 700 }}>{f}</span>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem', flexShrink: 0 }}>
              <a
                href="https://wa.me/573205046723?text=Hola%2C%20me%20interesa%20el%20servicio%20de%20Preselección%20y%20Validación%20de%20candidato.com.co"
                target="_blank" rel="noopener noreferrer"
                style={{
                  whiteSpace: 'nowrap', fontWeight: 700, fontSize: '.84rem',
                  background: 'var(--forest)', color: 'white',
                  borderRadius: 10, padding: '11px 22px', textDecoration: 'none',
                  boxShadow: '0 2px 8px rgba(27,59,62,.2)',
                  transition: 'opacity .15s', textAlign: 'center',
                }}
              >
                {t('Consultar servicio', 'Inquire about service')}
              </a>
              <a
                href="/app/matchgraph"
                style={{
                  whiteSpace: 'nowrap', fontWeight: 700, fontSize: '.82rem',
                  background: 'transparent', color: 'var(--forest)',
                  borderRadius: 10, padding: '10px 22px', textDecoration: 'none',
                  border: '1.5px solid rgba(27,59,62,.3)',
                  transition: 'all .15s', textAlign: 'center',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.4rem',
                }}
              >
                {t('Ver Match Graph', 'View Match Graph')}
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="pgrid">
        {plans.map(plan => (
          <div key={plan.qty} className={`pc${plan.featured ? ' feat' : ''}`}>
            {plan.badge && (
              <div className="pce">{t(plan.badge.es, plan.badge.en)}</div>
            )}
            {!plan.badge && <div style={{ height: '1.1rem' }} />}
            <div className="pcn">{t(plan.label.es, plan.label.en)}</div>
            <div className="pca">
              <sup>$</sup>{plan.price}
              {(() => {
                const suffix = 'priceSuffix' in plan ? (plan.priceSuffix as { es: string; en: string }) : null
                return suffix ? (
                  <span style={{ fontSize: '.9rem', fontWeight: 600, opacity: .7, marginLeft: 2 }}>
                    {lang === 'es' ? suffix.es : suffix.en}
                  </span>
                ) : null
              })()}
              <span> COP</span>
            </div>
            <div className="pcd" />
            <ul className="pcf">
              {(lang === 'es' ? plan.features.es : plan.features.en).map(f => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a
              href={plan.href}
              className={plan.featured ? 'btn btn-coral' : 'btn btn-outline'}
              style={{ width: '100%', justifyContent: 'center' }}
              {...(plan.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {t(plan.cta.es, plan.cta.en)}
            </a>
          </div>
        ))}
      </div>

      <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '.8rem', color: 'var(--ink-45)' }}>
        {tab === 'matching' ? (
          <>
            {t(
              '¿Tenés varias vacantes al mismo tiempo? ',
              'Several listings at once? ',
            )}
            <a
              href="https://wa.me/573205046723?text=Hola%2C%20vengo%20de%20candidato.com.co%20y%20me%20interesa%20un%20plan%20enterprise"
              style={{ color: 'var(--forest)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 2px' }}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('Hablemos por WhatsApp', 'Let\'s talk on WhatsApp')}
            </a>
          </>
        ) : (
          <>
            {t(
              '¿Más de 2 vacantes para preselección? ',
              'More than 2 roles for pre-selection? ',
            )}
            <a
              href="https://wa.me/573205046723?text=Hola%2C%20me%20interesa%20una%20demo%20del%20servicio%20de%20Preselección%20de%20candidato.com.co"
              style={{ color: 'var(--forest)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 2px' }}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('Solicitá una demo', 'Request a demo')}
            </a>
          </>
        )}
      </p>
    </section>
  )
}
