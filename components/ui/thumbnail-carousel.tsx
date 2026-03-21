"use client";
import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';

type GalleryItem = {
  id: number | string;
  url: string;
  title: string;
};

const FULL_WIDTH_PX = 120;
const COLLAPSED_WIDTH_PX = 35;
const GAP_PX = 2;
const MARGIN_PX = 2;

function Thumbnails({ index, setIndex, items }: { index: number; setIndex: (index: number) => void; items: GalleryItem[] }) {
  const thumbnailsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (thumbnailsRef.current) {
      let scrollPosition = 0;
      for (let i = 0; i < index; i++) {
        scrollPosition += COLLAPSED_WIDTH_PX + GAP_PX;
      }

      scrollPosition += MARGIN_PX;

      const containerWidth = thumbnailsRef.current?.offsetWidth || 0;
      const centerOffset = containerWidth / 2 - FULL_WIDTH_PX / 2;
      scrollPosition -= centerOffset;

      thumbnailsRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
      });
    }
  }, [index]);

  return (
    <div
      ref={thumbnailsRef}
      className='overflow-x-auto'
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <style>{`
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <div className='flex gap-0.5 h-20 pb-2' style={{ width: 'fit-content' }}>
        {items.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setIndex(i)}
            initial={false}
            animate={i === index ? 'active' : 'inactive'}
            variants={{
              active: {
                width: FULL_WIDTH_PX,
                marginLeft: MARGIN_PX,
                marginRight: MARGIN_PX,
              },
              inactive: {
                width: COLLAPSED_WIDTH_PX,
                marginLeft: 0,
                marginRight: 0,
              },
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className='relative shrink-0 h-full overflow-hidden rounded'
          >
            <img
              src={item.url}
              alt={item.title}
              className='w-full h-full object-cover pointer-events-none select-none'
              draggable={false}
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default function Component() {
  const [index, setIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const x = useMotionValue(0);

  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const { data, error } = await supabase
          .from('gallery_images')
          .select('*')
          .order('display_order', { ascending: true });

        if (error) {
          console.error('Error fetching gallery images:', error);
          // Fallback to static data if error
          setItems([
            { id: 1, url: '/Images/1.jpeg', title: 'A large body of water surrounded by mountains' },
            { id: 2, url: '/Images/2.jpeg', title: 'Abstract streaks of pink and blue on black' },
            { id: 3, url: '/Images/3.jpeg', title: 'Mountain Summit' },
            { id: 4, url: '/Images/4.jpeg', title: 'Alpine Landscape' },
            { id: 5, url: '/Images/5.jpeg', title: 'Mountain Range' },
            { id: 6, url: '/Images/6.jpeg', title: 'Mountain Wilderness' },
            { id: 7, url: '/Images/7.jpeg', title: 'Mountain Trail' },
          ]);
        } else {
          const galleryItems = (data || []).map((img: any) => ({
            id: img.id,
            url: img.image_url || '/Images/1.jpeg',
            title: img.title || 'Gallery Image',
          }));
          setItems(galleryItems.length > 0 ? galleryItems : [
            { id: 1, url: '/Images/1.jpeg', title: 'A large body of water surrounded by mountains' },
            { id: 2, url: '/Images/2.jpeg', title: 'Abstract streaks of pink and blue on black' },
            { id: 3, url: '/Images/3.jpeg', title: 'Mountain Summit' },
            { id: 4, url: '/Images/4.jpeg', title: 'Alpine Landscape' },
            { id: 5, url: '/Images/5.jpeg', title: 'Mountain Range' },
            { id: 6, url: '/Images/6.jpeg', title: 'Mountain Wilderness' },
            { id: 7, url: '/Images/7.jpeg', title: 'Mountain Trail' },
          ]);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
        // Fallback to static data
        setItems([
          { id: 1, url: '/Images/1.jpeg', title: 'A large body of water surrounded by mountains' },
          { id: 2, url: '/Images/2.jpeg', title: 'Abstract streaks of pink and blue on black' },
          { id: 3, url: '/Images/3.jpeg', title: 'Mountain Summit' },
          { id: 4, url: '/Images/4.jpeg', title: 'Alpine Landscape' },
          { id: 5, url: '/Images/5.jpeg', title: 'Mountain Range' },
          { id: 6, url: '/Images/6.jpeg', title: 'Mountain Wilderness' },
          { id: 7, url: '/Images/7.jpeg', title: 'Mountain Trail' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryImages();
  }, []);

  useEffect(() => {
    if (!isDragging && containerRef.current) {
      const containerWidth = containerRef.current?.offsetWidth || 1;
      const targetX = -index * containerWidth;

      animate(x, targetX, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    }
  }, [index, x, isDragging]);

  if (loading) {
    return (
      <div className='w-full container mx-auto p-4 lg:p-10'>
        <div className='text-center py-12'>
          <p className="text-lg">Loading gallery...</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className='w-full container mx-auto p-4 lg:p-10'>
        <div className='text-center py-12'>
          <p className="text-gray-600">No gallery images available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className='w-full container mx-auto p-4 lg:p-10'>
      <div className='flex flex-col gap-3'>
        {/* Main Carousel */}
        <div className='relative overflow-hidden rounded-lg bg-gray-100' ref={containerRef}>
          <motion.div
            className='flex'
            drag='x'
            dragElastic={0.2}
            dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={(e, info) => {
              setIsDragging(false);
              const containerWidth = containerRef.current?.offsetWidth || 1;
              const offset = info.offset.x;
              const velocity = info.velocity.x;

              let newIndex = index;

              // If fast swipe, use velocity
              if (Math.abs(velocity) > 500) {
                newIndex = velocity > 0 ? index - 1 : index + 1;
              }
              // Otherwise use offset threshold (30% of container width)
              else if (Math.abs(offset) > containerWidth * 0.3) {
                newIndex = offset > 0 ? index - 1 : index + 1;
              }

              // Clamp index
              newIndex = Math.max(0, Math.min(items.length - 1, newIndex));
              setIndex(newIndex);
            }}
            style={{ x }}
          >
            {items.map((item) => (
              <div key={item.id} className='shrink-0 w-full h-[600px]'>
                <img
                  src={item.url}
                  alt={item.title}
                  className='w-full h-full object-cover rounded-lg select-none pointer-events-none'
                  draggable={false}
                />
              </div>
            ))}
          </motion.div>

          {/* Previous Button */}
          <motion.button
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            aria-label="Previous image"
            className={`absolute left-4 text-black top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform z-10
              ${
                index === 0
                  ? 'opacity-40 cursor-not-allowed'
                  : 'bg-white hover:scale-110 hover:opacity-100 opacity-70'
              }`}
          >
            <svg
              className='w-6 h-6'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M15 19l-7-7 7-7'
              />
            </svg>
          </motion.button>

          {/* Next Button */}
          <motion.button
            disabled={index === items.length - 1}
            onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
            aria-label="Next image"
            className={`absolute text-black right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform z-10
              ${
                index === items.length - 1
                  ? 'opacity-40 cursor-not-allowed'
                  : 'bg-white hover:scale-110 hover:opacity-100 opacity-70'
              }`}
          >
            <svg
              className='w-6 h-6'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M9 5l7 7-7 7'
              />
            </svg>
          </motion.button>

          {/* Image Counter */}
          <div className='absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm'>
            {index + 1} / {items.length}
          </div>
        </div>

        <Thumbnails index={index} setIndex={setIndex} items={items} />
      </div>
    </div>
  );
}