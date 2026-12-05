import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Plataforma — Candidato®',
  description: 'Accedé a tu cuenta en Candidato® para ver tus matches, gestionar tu perfil y postularte a las mejores vacantes de Colombia.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://candidato.com.co/app' },
  openGraph: {
    title: 'Plataforma — Candidato®',
    description: 'Matching inteligente entre talento y empresas en Colombia.',
    url: 'https://candidato.com.co/app',
  },
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return children
}
