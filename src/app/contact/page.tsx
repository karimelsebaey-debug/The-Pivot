import { ContactPage } from '@/components/sections/ContactPage'
import { Navbar } from '@/components/nav/Navbar'
import { Footer } from '@/components/sections/Footer'

export const metadata = {
  title: 'Contact — THE PIVOT',
  description: 'Tell us about your project. We review the scope and come back with a tailored quote.',
}

export default function Contact() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100dvh' }} />
      <Footer showCta={false} />
      <ContactPage />
    </>
  )
}
