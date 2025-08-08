import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import image4 from '@/images/image4.jpeg'
import image5 from '@/images/image5.jpeg'
import image6 from '@/images/image6.jpeg'
import image7 from '@/images/image7.jpeg'
import image8 from '@/images/image8.jpeg'
import image9 from '@/images/image9.jpeg'
import img1 from '@/images/img1.jpeg'
import img2 from '@/images/img2.jpeg'
import img3 from '@/images/img3.jpeg'
import img4 from '@/images/img4.jpeg'
import Image from 'next/image'
import { Button } from '@/components/Button'
import { Fade, Zoom } from 'react-awesome-reveal'

export default function Club() {
  const images = [
    image4,
    image5,
    image6,
    image8,
    image7,
    image9,
    img1,
    img2,
    img3,
  ]
  const rotations = [
    '-rotate-2',
    'rotate-2',
    '-rotate-2',
    'rotate-2',
    '-rotate-2',
    'rotate-2',
  ]

  return (
    <>
      <Header />
      {/* Photo Collage */}
 <div className="relative bg-slate-300">
  <div className="mx-auto max-w-7xl xl:flex xl:justify-between xl:px-8 2xl:justify-end">
    <div className="bg-slate-300 xl:flex xl:w-1/2 xl:shrink xl:grow-0 2xl:absolute 2xl:inset-y-0 2xl:right-1/2 2xl:w-1/2">
      <Zoom cascade duration={600} triggerOnce>
        <div className="relative flex flex-wrap items-center justify-center gap-6 bg-slate-300 pt-6 pb-6 xl:-ml-8 xl:h-auto xl:w-full xl:grow 2xl:ml-0 xl:pt-40">
          {images.map((src, i) => (
            <div
              key={i}
              className={`rounded-xs bg-white p-2 shadow-lg ${rotations[i % rotations.length]} transition-transform duration-300 hover:scale-105 ${i > 3 ? 'hidden xl:block' : ''}`}
            >
              <Image
                src={src}
                alt="images of the gym"
                className="h-40 w-40 rounded-md object-cover xl:h-48 xl:w-48"
              />
            </div>
          ))}
        </div>
      </Zoom>
    </div>
         <div className="px-6 xl:contents">
      <div className="mx-auto max-w-2xl pt-16 pb-24 sm:pt-20 sm:pb-32 xl:mr-0 xl:ml-8 xl:w-full xl:max-w-lg xl:flex-none xl:pt-32 2xl:w-1/2">
              <Fade direction="down" triggerOnce>
                <p className="font-display text-base/7 font-semibold text-slate-600">
                  JOIN THE CLUB
                </p>
              </Fade>
              <Fade direction="up" delay={100} triggerOnce>
                <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-pretty text-gray-700 sm:text-5xl">
                  OUR CORE VALUES
                </h1>
              </Fade>
              <Fade direction="up" delay={200} triggerOnce>
                <p className="mt-6 font-display text-xl/8 text-gray-700">
                  Movement & strength group fitness classes led by expert
                  coaches results focused training ensuring you achieve your
                  goals. Wellness & balance thoughtful guidance that prioritises
                  long-term wellbeing. A good lifestyle-led approach to
                  sustainable health community & connection. A welcoming,
                  inclusive atmosphere classes & events that bring people
                  together.
                </p>
              </Fade>
              <Fade direction="up" delay={300} triggerOnce>
                <div className="mt-10 max-w-xl font-display text-base/7 text-gray-700 lg:max-w-none">
                  <p>
                    The Smile & Lift Club is a friendly, results-focused fitness
                    facility designed to support your health, fitness &
                    wellbeing. A space to build fitness, confidence, create
                    healthy habits and feel part of a like-minded community.
                    With a focus on results, connection, and elevated wellbeing.
                    The Smile & Lift Club is designed to help you thrive.
                  </p>
                  <p className='mt-4'>
                    <span className='font-bold'>What we offer?</span> Our coach-led sessions are designed to
                    challenge and support all fitness levels. Whether you’re
                    building strength, improving fitness, or finding balance,
                    our classes are structured to deliver results — every time.
                    Indoor and outdoor training options, flexible schedule and
                    pricing optional accountability and support.
                  </p>
                  <Zoom delay={400} triggerOnce>
                    <div className="relative mx-auto flex max-w-lg justify-center">
                      <Button
                        href="https://apps.apple.com/gb/app/smile-lift/id6747874536"
                        color="slate"
                        className="mt-10"
                      >
                        <span className="p-2 font-display">
                          JOIN OUR COMMUNITY
                        </span>
                      </Button>
                    </div>
                  </Zoom>
                </div>
              </Fade>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
