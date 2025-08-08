'use client'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

const people = [
  {
    name: 'Leslie Alexander',
    role: 'Co-Founder / CEO',
    imageUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80',
    location: 'Toronto, Canada',
  },
  {
    name: 'David Smith',
    role: 'Senior Developer',
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80',
    location: 'Sydney, Australia',
  },
  {
    name: 'Leslie Alexander',
    role: 'Co-Founder / CEO',
    imageUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80',
    location: 'Toronto, Canada',
  },
  {
    name: 'David Smith',
    role: 'Senior Developer',
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=1024&h=1024&q=80',
    location: 'Sydney, Australia',
  },
]

export default function GalleryPage() {
  return (
    <>
      <Header />
      <div className="bg-gray-700 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
              Gallery
            </h2>
            <p className="mt-6 text-lg/8 text-gray-300">
              We’re a dynamic group of individuals who are passionate about what
              we do and dedicated to delivering the best results for our
              clients.
            </p>
          </div>

          <div className="mt-20 block sm:hidden">
            <Swiper
              spaceBetween={16}
              slidesPerView={1.05}
              pagination={{ clickable: true }}
              style={{ paddingRight: '16px' }}
            >
              {people.map((person) => (
                <SwiperSlide key={person.name}>
                  <div className="mx-auto flex max-w-xs flex-col items-center rounded-lg bg-white px-4 pt-4 pb-6 shadow-lg">
                    <Image
                      alt="images of the gym"
                      src={person.imageUrl}
                      width={400}
                      height={372}
                      className="aspect-14/13 w-full rounded-md border border-gray-200 object-cover"
                      unoptimized
                      loading="lazy"
                    />
                    <div className="mt-4 text-center">
                      <h3 className="text-base font-bold text-gray-900">
                        {person.name}
                      </h3>
                      <p className="text-sm text-gray-700">{person.role}</p>
                      <p className="text-xs text-gray-400">{person.location}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <ul
            role="list"
            className="mx-auto mt-20 grid hidden max-w-2xl grid-cols-1 gap-x-8 gap-y-14 sm:grid sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3 xl:grid-cols-4"
          >
            {people.map((person) => (
              <li key={person.name}>
                <div className="mx-auto flex max-w-xs flex-col items-center rounded-lg bg-white px-4 pt-4 pb-6 shadow-lg">
                  <Image
                    alt="images of the gym"
                    src={person.imageUrl}
                    width={400}
                    height={372}
                    className="aspect-14/13 w-full rounded-md border border-gray-200 object-cover"
                    unoptimized
                    loading="lazy"
                  />
                  <div className="mt-4 text-center">
                    <h3 className="text-base font-bold text-gray-900">
                      {person.name}
                    </h3>
                    <p className="text-sm text-gray-700">{person.role}</p>
                    <p className="text-xs text-gray-400">{person.location}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Footer />
    </>
  )
}
