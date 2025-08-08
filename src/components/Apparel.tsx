import Image from 'next/image'
import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import cap from '@/images/cap.jpeg'
import hoodie from '@/images/hoodie.jpeg'
import tshirt from '@/images/tshirt.jpeg'
import beanie from '@/images/beanie.jpeg'
import { Fade, Zoom } from 'react-awesome-reveal' // Add animation imports

export function Apparel() {
  return (
    <section
      id="get-started-today"
      className="relative overflow-hidden bg-[#e0cdb7] pt-32"
    >
      <Container className="relative pb-0">
        <div className="mx-auto text-center">
          <Fade direction="down" triggerOnce>
            <h2 className="font-display text-3xl tracking-tight text-slate-700 sm:text-4xl">
              Smile & Lift Apparel
            </h2>
          </Fade>
          <Fade direction="up" delay={150} triggerOnce>
            <p className="mt-4 text-center font-display text-lg tracking-tight text-slate-600">
              Shop our exclusive range of Smile & Lift clothing!
            </p>
          </Fade>
          <Zoom cascade duration={600} triggerOnce>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
              <div className="rounded-xs bg-white p-4 shadow-2xl">
                <Image
                  src={cap}
                  alt="Smile & Lift Cap"
                  className="h-auto w-full rounded-md"
                />
                <h3 className="mt-2 text-center text-lg font-semibold text-slate-600">
                  Smile & Lift Cap
                </h3>
              </div>
              <div className="rounded-xs bg-white p-4 shadow-2xl">
                <Image
                  src={beanie}
                  alt="Smile & Lift Beanie"
                  className="h-auto w-full rounded-md"
                />
                <h3 className="mt-2 text-center text-lg font-semibold text-slate-600">
                  Smile & Lift Beanie
                </h3>
              </div>
              <div className="rounded-xs bg-white p-4 shadow-2xl">
                <Image
                  src={hoodie}
                  alt="Smile & Lift Hoodie"
                  className="h-auto w-full rounded-md"
                />
                <h3 className="mt-2 text-center text-lg font-semibold text-slate-600">
                  Smile & Lift Hoodie
                </h3>
              </div>
              <div className="rounded-xs bg-white p-4 shadow-2xl">
                <Image
                  src={tshirt}
                  alt="Smile & Lift T-Shirt"
                  className="h-auto w-full rounded-md"
                />
                <h3 className="mt-2 text-center text-lg font-semibold text-slate-600">
                  Smile & Lift T-Shirt
                </h3>
              </div>
            </div>
          </Zoom>
          <Zoom delay={400} triggerOnce>
            <div className="mt-10 flex justify-center">
              <Button
                href="https://apps.apple.com/gb/app/smile-lift/id6747874536"
                color="slate"
              >
                <span className="p-2 px-20 font-display">CLICK TO SHOP</span>
              </Button>
            </div>
          </Zoom>
        </div>
      </Container>
    </section>
  )
}