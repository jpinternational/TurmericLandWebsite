'use client';
import React from 'react'
import './page.css'
import Image from 'next/image'
import { motion } from 'framer-motion'

const HomePage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  } as any;

  return (
    <div className='w-full'>
      <motion.div
        className='container mx-auto px-6 md:px-12 pt-48'
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants} className='text-center tracking-tighter leading-tight max-w-4xl mx-auto text-4xl md:text-7xl primary-font'>Exporting India’s Golden Spice to the World</motion.h1>
        <motion.p variants={itemVariants} className='max-w-4xl mx-auto text-center leading-loose text-base mt-4'>Delivering premium-grade turmeric sourced from India’s heartland. At Turmericland, we combine tradition, sustainability, and global standards to bring you the finest turmeric — trusted by partners across continents.</motion.p>
        <motion.button
          variants={itemVariants}
          className='text-sm mt-8 ps-2 pe-6 py-2 rounded-full bg-primary-color text-white font-medium primary-color flex items-center justify-center gap-3 mx-auto cursor-pointer'
          onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className='w-12 h-12 rounded-full bg-white flex items-center justify-center' aria-hidden="true">
            <Image src="/Images/turmeric-ico.svg" alt="Product Icon" width={24} height={24} className="m-auto" />
          </span>
          <span>View Our Products</span>
        </motion.button>
        <motion.div variants={itemVariants}>
          <Image src="/Images/hero-image.png" alt="Premium turmeric and spices exported from Erode, India by Turmericland" width={1200} height={800} className="mx-auto mt-12" />
        </motion.div>
      </motion.div>
    </div>
  )
}

export default HomePage