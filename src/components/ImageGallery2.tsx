import pic1 from '@/images/pic1.jpeg'
import pic2 from '@/images/pic2.jpeg'
import pic3 from '@/images/pic3.jpeg'
import pic4 from '@/images/pic4.jpeg'
import pic5 from '@/images/image6.jpeg'
import image7 from '@/images/image7.jpeg'
import image8 from '@/images/image8.jpeg'
import image9 from '@/images/image9.jpeg'
import Image from 'next/image'
import { Zoom } from 'react-awesome-reveal'

export function ImageGallery2() {
  const images = [pic1, image9, pic2, image7, pic3, image8, pic4, pic5]
  const rotations = ['-rotate-3', 'rotate-2', '-rotate-2', 'rotate-3', '-rotate-1', 'rotate-1']
  return (
    <div className="flex flex-wrap justify-center gap-6 pt-12 pb-12 bg-gray-800">
      <Zoom cascade duration={600} triggerOnce>
        {images.map((src, i) => (
          <div
            key={i}
            className={`bg-white p-2 shadow-lg rou nded-xs ${rotations[i % rotations.length]} transition-transform duration-300 hover:scale-105`}
          >
            <Image src={src} alt="images of the gym" className="w-40 h-40 lg:w-34 lg:h-34 object-cover rounded-md" />
          </div>
        ))}
      </Zoom>
    </div>
  )
}