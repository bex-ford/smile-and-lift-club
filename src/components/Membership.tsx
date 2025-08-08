'use client'
import { CheckIcon } from '@heroicons/react/20/solid'
import { Button } from './Button'
import { Fade, Slide, Zoom } from 'react-awesome-reveal'

const tiers = [
  {
    name: 'TRAIN 2X PER WEEK',
    id: 'tier-freelancer',
    href: '#',
    price: { monthly: '£66 per month' },
    description: '',
    features: ['8 SESSIONS PER MONTH'],
    mostPopular: false,
  },
  {
    name: 'TRAIN UNLIMITED',
    id: 'tier-startup',
    href: '#',
    price: { monthly: '£86 per month' },
    description: '',
    features: [
      <>
        UNLIMITED SESSIONS
        <br />
        PER MONTH
      </>,
    ],
    mostPopular: true,
  },
  {
    name: 'TRAIN 3X PER WEEK',
    id: 'tier-enterprise',
    href: '#',
    price: { monthly: '£76 per month' },
    description: '',
    features: ['12 SESSIONS PER MONTH'],
    mostPopular: false,
  },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export function Membership() {
  return (
    <section
      id="pricing"
      aria-label="Pricing"
      className="bg-slate-200 py-20 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Fade direction="down" triggerOnce>
            <h2 className="font-display text-3xl tracking-tight text-slate-700 sm:text-4xl">
              MEMBERSHIP OPTIONS
            </h2>
          </Fade>
          <Fade direction="up" delay={200} triggerOnce>
            <p className="mt-4 font-display text-lg tracking-tight text-slate-600">
              We provide a range of memberships to suit your goals, lifestyle, and
              schedule. From group fitness classes to personalised training and
              ongoing support, our approach is professional, clear, and tailored.
              Supported by our Member App that keeps every member on track to
              achieve their goals.
            </p>
          </Fade>
        </div>
        <div className="flex justify-center">
          <fieldset aria-label="Payment frequency"></fieldset>
        </div>
        <Slide direction="up" cascade duration={600} triggerOnce>
          <div className="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className={classNames(
                  tier.mostPopular
                    ? 'bg-slate-700 text-slate-100 ring-2 ring-slate-900/10'
                    : 'ring-1 ring-slate-900/20',
                  'rounded-sm p-8 xl:p-10',
                )}
              >
                <div className="flex items-center justify-between gap-x-4 lg:gap-x-2">
                  <h3
                    id={tier.id}
                    className={classNames(
                      'font-display text-xl font-semibold',
                      tier.mostPopular ? 'text-slate-100' : 'text-slate-900',
                    )}
                  >
                    {tier.name}
                  </h3>
                  {tier.mostPopular ? (
                    <p className="rounded-full bg-slate-100 px-2.5 py-1 font-display text-xs/5 font-semibold text-slate-900">
                      Most popular
                    </p>
                  ) : null}
                </div>
                <p
                  className={classNames(
                    'mt-4 text-sm/6',
                    tier.mostPopular ? 'text-slate-100' : 'text-slate-900',
                  )}
                >
                  {tier.description}
                </p>
                <p
                  className={classNames(
                    'mt-2 font-display text-2xl font-semibold',
                    tier.mostPopular ? 'text-slate-100' : 'text-slate-900',
                  )}
                >
                  {tier.price.monthly}
                </p>
                <ul
                  role="list"
                  className={classNames(
                    'mt-8 space-y-3 font-display text-xl xl:mt-10',
                    tier.mostPopular ? 'text-slate-100' : 'text-gray-900',
                  )}
                >
                  {tier.features.map((feature, idx) => (
                    <li
                      key={
                        typeof feature === 'string' ? feature : `feature-${idx}`
                      }
                      className="flex gap-x-3"
                    >
                      <CheckIcon
                        aria-hidden="true"
                        className={classNames(
                          'h-6 w-5 flex-none font-display',
                          tier.mostPopular ? 'text-slate-100' : 'text-slate-900',
                        )}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Slide>
        <Zoom delay={400} triggerOnce>
          <div className="relative mx-auto flex max-w-lg justify-center">
            <Button
              href="https://apps.apple.com/gb/app/smile-lift/id6747874536"
              color="slate"
              className="mt-10"
            >
              <span className="p-2 font-display">JOIN OUR COMMUNITY</span>
            </Button>
          </div>
        </Zoom>
      </div>
    </section>
  )
}
