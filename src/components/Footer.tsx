import Link from 'next/link'
import { Container } from '@/components/Container'
import { NavLink } from '@/components/NavLink'
import Logo from '@/images/logo.png'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-[#e0cdb7]">
      <Container>
        <div className="py-16">
          <div className="flex justify-center">
            <Image
              src={Logo}
              alt="Smile & Lift Club Logo"
              className="h-24 w-auto"
            />
          </div>
          <nav className="mt-10 font-display text-sm" aria-label="quick links">
            <div className="-my-1 flex justify-center gap-x-6">
              {/* <NavLink href="/about">ABOUT</NavLink> */}
              <NavLink href="club">JOIN THE CLUB</NavLink>
              <NavLink href="/contact">CONTACT</NavLink>
            </div>
          </nav>
        </div>
        <div className="flex flex-col items-center py-10 sm:flex-row-reverse sm:justify-between">
          <div className="flex gap-x-6">
            <Link
              href="https://www.facebook.com/people/Smile-Lift-Fitness/100057374952839"
              className="group"
              aria-label="Smile & Lift Club on Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="h-6 w-6 fill-slate-700 group-hover:fill-slate-700"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0" />
              </svg>
            </Link>
            <Link
              href="https://instagram.com/smileandliftfit"
              className="group"
              aria-label="The Smile & Lift Club on Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="h-6 w-6 fill-slate-700 group-hover:fill-slate-700"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.25.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
              </svg>
            </Link>
          </div>
          <p className="text-md mt-6 text-center text-slate-700 sm:mt-0">
            The Yard, Off Cheadle Road
            <span className="block">Hylton Castle</span>
            <span className="block">SR5 3NP </span>
          </p>
          <p className="mt-6 text-sm text-center text-slate-700 sm:mt-0">
            Copyright &copy; {new Date().getFullYear()} The Smile & Lift Club.
            All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
