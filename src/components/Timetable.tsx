import Image from 'next/image'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import timetableImage from '@/images/timetable.jpeg'
import { Fade, Zoom } from 'react-awesome-reveal' // Add animation imports

export function Timetable() {
  return (
    <section
      id="get-started-today"
      className="relative overflow-hidden bg-[#e0cdb7] py-32"
    >
      <Container className="relative">
        <div className="mx-auto flex flex-col items-center text-center lg:flex-row-reverse lg:items-start lg:text-left">
          {/* Text (top on mobile, right on desktop) */}
          <div className="flex w-full flex-col justify-center lg:w-1/2">
            <Fade direction="down" triggerOnce>
              <h1 className="font-display text-3xl tracking-tight text-slate-700 sm:text-4xl">
                CLASS TIMETABLE
              </h1>
            </Fade>
            <Fade direction="up" delay={150} triggerOnce>
              <h1 className="pt-4 font-display text-xl tracking-tight text-slate-700 sm:text-3xl">
                HOW OUR CLASSES WORK
              </h1>
            </Fade>
            <Fade direction="up" delay={300} triggerOnce>
              <p className="mt-4 font-display text-lg tracking-tight text-slate-600">
                Each session is a carefully programmed, full- body workout,
                combining strength training and cardiovascular conditioning. Our
                goal is to help members:{' '}
                <span className="font-bold">
                  Improve fitness, strength and endurance. Boost confidence &
                  motivation and achieve long-term, sustainable progress &
                  results.
                </span>{' '}
                No two sessions are the same, but every one is grounded in our
                proven formula:{' '}
                <span className="font-bold">
                  progressive, balanced, and results-focused.
                </span>
              </p>
            </Fade>
            <Zoom delay={450} triggerOnce>
              <div className="mt-10 flex justify-center lg:justify-start">
                <Button
                  href="https://apps.apple.com/gb/app/smile-lift/id6747874536"
                  color="slate"
                  className="mt-10"
                >
                  <span className="p-2 px-20 font-display">BOOK TODAY</span>
                </Button>
              </div>
            </Zoom>
          </div>
          {/* Timetable Image (left on desktop, bottom on mobile) */}
          <Zoom delay={600} triggerOnce>
            <div className="flex w-full lg:pr-16">
              <Image
                src={timetableImage}
                alt="Timetable"
                className="mx-auto mt-8 rounded-lg shadow-lg lg:mt-0"
                width={800}
                height={600}
              />
            </div>
          </Zoom>
        </div>
      </Container>
    </section>
  )
}