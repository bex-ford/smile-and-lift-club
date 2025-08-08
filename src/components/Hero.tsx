import { Container } from '@/components/Container'
import heroImage from '@/images/heroImage.jpeg'
import { Slide } from 'react-awesome-reveal'

export function Hero() {
  return (
    <div
      className="relative bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImage.src})`,
      }}
    >
      <div className="absolute inset-0 bg-black/70" aria-hidden="true" />
      <Container className="relative z-10 pt-20 pb-16 text-center lg:pt-32">
        <h1 className="mx-auto max-w-4xl pt-12 pb-12 text-left font-display text-5xl font-medium tracking-tight text-[#e0cdb7] sm:text-7xl">
          <Slide direction="up" duration={400} triggerOnce>
            Feel Good.
          </Slide>
          <Slide direction="up" duration={600} delay={200} triggerOnce>
            <span className="block">Live Well.</span>
          </Slide>
          <Slide direction="up" duration={800} delay={400} triggerOnce>
            <span className="block">Lift Others.</span>
          </Slide>
        </h1>
        <Slide direction="up" duration={1000} delay={600} triggerOnce>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-bold tracking-tight text-[#e0cdb7]">
            EST. 2019
          </p>
        </Slide>
      </Container>
    </div>
  )
}
