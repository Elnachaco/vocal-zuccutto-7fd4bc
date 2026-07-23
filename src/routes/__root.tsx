import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: 'SmartShop El Campello | Reparación de móviles, ordenadores y telefonía DIGI',
      },
      {
        name: 'description',
        content:
          'Reparación de móviles, tablets y ordenadores, accesorios tecnológicos y atención DIGI en El Campello. Diagnóstico honesto, buen trato y soluciones rápidas.',
      },
      {
        property: 'og:title',
        content: 'SmartShop El Campello | Reparación de móviles, ordenadores y telefonía DIGI',
      },
      {
        property: 'og:description',
        content:
          'Reparación de móviles, tablets y ordenadores, accesorios tecnológicos y atención DIGI en El Campello. Diagnóstico honesto, buen trato y soluciones rápidas.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap',
      },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
