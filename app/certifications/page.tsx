"use client"
import React, { useEffect, useState } from "react";
import Image from "next/image";
import "./page.css";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";

type Certification = {
  id: string
  title: string
  description: string
  image_url: string
}

const CertificationPage = () => {
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  } as any;

  useEffect(() => {
    const fetchCertifications = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('certifications')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Error fetching certifications:', error)
          setError('Failed to load certifications')
        } else {
          setCertifications(data || [])
        }
      } catch (err) {
        console.error('Unexpected error:', err)
        setError('Failed to load certifications')
      } finally {
        setLoading(false)
      }
    }

    fetchCertifications()
  }, [])

  if (loading) {
    return (
      <div className="w-full bg-white py-20">
        <div className="text-center">
          <p className="text-lg">Loading certifications...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full bg-white py-20">
        <div className="text-center">
          <p className="text-lg text-red-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full bg-white py-20">
      {/* Heading Section */}
      <div className="container mx-auto px-6 md:px-12 pt-16">
        <h2 className="text-center tracking-tighter leading-tight max-w-3xl mx-auto text-4xl md:text-5xl primary-font text-[#442D00]">
          Our Certifications
        </h2>
        <p className="text-gray-700 leading-relaxed text-base text-center max-w-3xl mx-auto">
          Our global certifications — FSSAI, GMP, and ISO — reflect our
          commitment to food safety, consistency, and international quality
          excellence.
        </p>
      </div>

      {/* Certification Badges */}
      {certifications.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No certifications available at the moment.</p>
        </div>
      ) : (
        <motion.div
          className="container mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-3 gap-16 mt-16 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {certifications.map((certification) => (
            <motion.div key={certification.id} variants={itemVariants} className="flex flex-col items-center">
              <Image
                src={certification.image_url || '/Images/certified1.svg'}
                alt={certification.title || 'Certification'}
                width={180}
                height={180}
                className="mb-6"
                onError={(e) => {
                  ; (e.target as HTMLImageElement).src = '/Images/certified1.svg'
                }}
              />
              <h3 className="text-xl font-semibold text-[#442D00] mb-2 primary-font">
                {certification.title || 'Certification'}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                {certification.description || 'No description available.'}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default CertificationPage;