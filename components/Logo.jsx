import Image from 'next/image'
import React from 'react'

const Logo = () => {
  return (
    <div>
      <Image
        src="/logo/SG Dental Care Logo.png"
        alt='SG Dental Care Logo Image'
        width={120}
        height={80}
        priority
        className="w-auto h-auto object-contain"
      />
    </div>
  )
}

export default Logo