"use client"
import React, { useEffect, useState } from "react";
import Image from "next/image";
import "./page.css";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";

type Testimonial = {
  id: string
  name: string
  review_text: string
  profile_image_url: string
  rating: number
}

const ReviewPage = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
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
    const fetchTestimonials = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('testimonials')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Error fetching testimonials:', error)
          setError('Failed to load testimonials')
        } else {
          setTestimonials(data || [])
        }
      } catch (err) {
        console.error('Unexpected error:', err)
        setError('Failed to load testimonials')
      } finally {
        setLoading(false)
      }
    }

    fetchTestimonials()
  }, [])

  if (loading) {
    return (
      <div className="h-auto review-page w-full mt-12">
        <div className="container mx-auto p-4 pt-16">
          <div className="text-center">
            <p className="text-lg">Loading testimonials...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-auto review-page w-full mt-12">
        <div className="container mx-auto p-4 pt-16">
          <div className="text-center">
            <p className="text-lg text-red-600">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-auto review-page w-full mt-12 py-10">
      <div className="container mx-auto px-6 md:px-12 pt-16">
        {/* Heading */}
        <h1 className="text-center tracking-tighter leading-tight max-w-3xl mx-auto text-4xl md:text-5xl primary-font text-[#442D00]">
          Trusted by Partners Worldwide
        </h1>
        <p className="max-w-4xl mx-auto text-center leading-relaxed text-base mt-3 text-gray-700">
          Our commitment to quality and reliability has earned the trust of clients across the globe. Here's what our partners say about working with Turmericland.
        </p>

        {/* GRID SECTION */}
        {testimonials.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No testimonials available at the moment.</p>
          </div>
        ) : (
          <div className="py-12">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-14"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {testimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  variants={itemVariants}
                  className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col gap-4 text-left h-full"
                  style={{ borderColor: "#E7EAEC", borderWidth: "1.34px" }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image
                        src={testimonial.profile_image_url || '/Images/profile1.svg'}
                        alt={testimonial.name || 'Reviewer'}
                        width={60}
                        height={60}
                        className="rounded-full object-cover"
                        onError={(e) => {
                          ; (e.target as HTMLImageElement).src = '/Images/profile1.svg'
                        }}
                      />
                    </div>
                    <Image
                      src="/Images/stars.svg"
                      alt="Rating"
                      width={100}
                      height={20}
                      className="object-contain w-32"
                    />
                  </div>
                  <div className="mt-12">
                    <h4 className="text-lg font-semibold text-[#1E1E1E] primary-font">
                      {testimonial.name || 'Anonymous'}
                    </h4>
                    <p className="text-gray-600 text-sm leading-7 mt-2">
                      {testimonial.review_text || 'No review text available.'}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewPage;