import { createFileRoute } from '@tanstack/react-router'
import { LangProvider } from '@/lib/lang-context'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { Honesty } from '@/components/Honesty'
import { Digi } from '@/components/Digi'
import { Products } from '@/components/Products'
import { Why } from '@/components/Why'
import { Reviews } from '@/components/Reviews'
import { About } from '@/components/About'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Services />
        <Honesty />
        <Digi />
        <Products />
        <Why />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </LangProvider>
  )
}
