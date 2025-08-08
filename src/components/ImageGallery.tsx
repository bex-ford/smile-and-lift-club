import image2 from '@/images/image2.jpeg'
import image3 from '@/images/image3.jpeg'
import image4 from '@/images/image4.jpeg'
import image5 from '@/images/image5.jpeg'
import image6 from '@/images/image6.jpeg'
import image7 from '@/images/image7.jpeg'
import image8 from '@/images/image8.jpeg'
import image9 from '@/images/image9.jpeg'
import Image from 'next/image'
import { Zoom } from 'react-awesome-reveal'

export function ImageGallery() {
  const images = [image2, image3, image4, image5, image6, image7, image8, image9]
  const rotations = ['-rotate-3', 'rotate-2', '-rotate-2', 'rotate-3', '-rotate-1', 'rotate-1']
  return (
    <div className="flex flex-wrap justify-center gap-6 pt-12 pb-12 bg-gray-800">
      <Zoom cascade duration={600} triggerOnce>
        {images.map((src, i) => (
          <div
            key={i}
            className={`bg-white p-2 shadow-lg rounded-xs ${rotations[i % rotations.length]} transition-transform duration-300 hover:scale-105`}
          >
            <Image src={src} alt="images of the gym" className="w-40 h-40 lg:w-34 lg:h-34 object-cover rounded-md" />
          </div>
        ))}
      </Zoom>
    </div>
  )
}