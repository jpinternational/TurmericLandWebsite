import Component from '@/components/ui/thumbnail-carousel'
import React from 'react'

const Gallery = () => {
  return (
    <div id="gallery">
      <div className="container mx-auto px-6 md:px-12 pt-16">
        <h2 className="text-center tracking-tighter leading-tight max-w-3xl mx-auto text-4xl md:text-5xl primary-font text-[#442D00]">
          Our Spice Gallery
        </h2>
        <p className="max-w-4xl mx-auto text-center leading-relaxed text-base mt-3 text-gray-700">
          Discover our finest collection of export-grade Indian spices, carefully processed and prepared for global markets.
        </p>
      </div>
      <Component />
    </div>
  )
}

export default Gallery