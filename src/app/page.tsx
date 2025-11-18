import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function HomePage() {
  return (
    <>
      <main> 
        <Hero />
        <ServiceCard />
      </main>
      <WhatsAppButton />
    </>
  )
}