import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { Fade, Zoom } from 'react-awesome-reveal'

export function Mission() {
  return (
    <section
      id="get-started-today"
      className="relative overflow-hidden bg-[#e0cdb7] py-32"
    >
      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <Fade direction="down" triggerOnce>
            <h2 className="font-display text-3xl tracking-tight text-slate-700 sm:text-4xl">
              OUR MISSION
            </h2>
          </Fade>
          <Fade direction="up" delay={200} triggerOnce>
            <p className="mt-4 font-display text-lg tracking-tight text-slate-600">
              To create lasting, positive change for every individual who steps
              into our facility. We combine professional coaching, a supportive
              environment and uplifting surroundings to help you achieve real
              results — physically & mentally. This is training for purpose,
              balance & longevity (while working hard, having fun and enjoying
              the process).{' '}
            </p>
          </Fade>
          <Zoom delay={400} triggerOnce>
            <Button
              href="https://apps.apple.com/gb/app/smile-lift/id6747874536"
              color="slate"
              className="mt-10"
            >
              <span className="p-2 font-display">DOWNLOAD OUR APP</span>
            </Button>
          </Zoom>
        </div>
      </Container>
    </section>
  )
}
