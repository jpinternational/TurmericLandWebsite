'use client';
import React from 'react'
import './page.css'
import Image from 'next/image'

const QualityPage = () => {
  return (
    <div className='quality-page  w-full'>
      <div className='container mx-auto px-6 md:px-12 pt-16'>

        <div className="flex flex-col-reverse md:flex-row gap-10 pt-10">

          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center items-start w-full md:w-1/2">
            <h3 className="text-[#000000] text-3xl md:text-5xl font-medium mb-4 leading-snug tracking-tighter primary-font">
              From Turmeric City to the World — Pure, Authentic, Trusted.
            </h3>

            <p className="text-gray-700 mb-6 text-lg leading-10 text-base">
              At <span className="font-bold">Turmericland</span>, we bring you the finest turmeric products sourced from India’s renowned Turmeric City. Since 2015,
              our commitment has been simple — to deliver purity, quality, and trust in every grain.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3  text-base">
                <Image
                  src="/Images/tick.svg"
                  alt="Checkmark"
                  width={8}
                  height={8}
                  className=" w-7 h-7"

                />
                <span className="text-gray-700">
                  <span className="font-semibold">Premium Quality –</span> Naturally sourced and carefully processed.
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Image
                  src="/Images/tick.svg"
                  alt="Checkmark"
                  width={8}
                  height={8}
                  className=" w-7 h-7"

                />
                <span className="text-gray-700">
                  <span className="font-semibold">Global Reach –</span> Supplying trusted partners across continents.
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Image
                  src="/Images/tick.svg"
                  alt="Checkmark"
                  width={8}
                  height={8}
                  className=" w-7 h-7"

                />                  <span className="text-gray-700">
                  <span className="font-semibold">Custom Solutions –</span> Packaging and grades tailored to your needs.
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Image
                  src="/Images/tick.svg"
                  alt="Checkmark"
                  width={8}
                  height={8}
                  className=" w-7 h-7"

                />
                <span className="text-gray-700">
                  <span className="font-semibold">Ethical Sourcing –</span> Supporting farmers and sustainable farming.
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Image
                  src="/Images/tick.svg"
                  alt="Checkmark"
                  width={8}
                  height={8}
                  className=" w-7 h-7"

                />
                <span className="text-gray-700">
                  <span className="font-semibold">Trusted Service –</span> Consistent quality and on-time delivery worldwide.
                </span>
              </li>
            </ul>

            <button
              className='text-sm mt-0 ps-2 pe-6 py-2 rounded-full bg-primary-color text-white font-medium primary-color flex items-center justify-center gap-3 cursor-pointer'
              id="quality"
              onClick={() => document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className='w-12 h-12 rounded-full bg-white flex items-center justify-center' aria-hidden="true">
                <Image src="/Images/turmeric-ico.svg" alt="Product Icon" width={24} height={24} className="m-auto" />
              </span>
              <span>Contact For Free Quote</span>
            </button>
          </div>

          <div className="flex justify-center quality-image-bg rounded-2xl pt-10 px-8 w-full md:w-1/2">
            <Image
              src="/Images/manjalquality.png"
              alt="Turmeric Quality"
              width={900}
              height={900}
              className="w-full rounded-lg object-contain"
              unoptimized={true}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default QualityPage;