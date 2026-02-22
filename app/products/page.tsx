"use client";
import React, { useEffect, useState } from 'react';
import './page.css';
import Image from 'next/image';
import ProductModal from './detail';
import { supabase } from '@/lib/supabaseClient';

import { motion } from 'framer-motion';

type Product = {
  id: string;
  title: string;
  short_description: string;
  description: string;
  price: number;
  images: string[];
};

const ProductPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        ease: "easeOut"
      }
    }
  } as any;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching products:', error);
          setError('Failed to load products');
        } else {
          setProducts(data || []);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className='product-page w-full flex items-center justify-center'>
        <div className="text-center">
          <p className="text-lg">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='product-page w-full flex items-center justify-center'>
        <div className="text-center">
          <p className="text-lg text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className='product-page w-full py-10'>
      <div className='container mx-auto px-6 md:px-12 pt-16'>
        <h1 className='text-center tracking-tighter leading-tight max-w-3xl mx-auto text-4xl md:text-5xl primary-font'>Our Products</h1>
        <p className='max-w-4xl mx-auto text-center leading-loose text-base mt-2'>Pure, authentic turmeric — rich in color, aroma, and natural goodness.</p>

        <div className="py-12">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {products.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600">No products available at the moment.</p>
              </div>
            ) : (
              products.map((product) => {
                const imageUrl = product.images && product.images.length > 0
                  ? product.images[0]
                  : '/Images/productimg1.svg'; // fallback image

                return (
                  <motion.div key={product.id} variants={itemVariants}>
                    <ProductModal
                      product={{
                        title: product.title || 'Untitled Product',
                        price: product.price || 0,
                        images: product.images || [],
                        description: product.description || product.short_description || 'No description available.',
                        sizes: ["250g", "500g", "1kg"], // Default sizes
                        howToUse: "Usage info", // Default
                        ingredients: "Ingredient info" // Default
                      }}
                    >
                      <div className="bg-white border border-gray-200 rounded-2xl transition hover:border-gray-200 p-3 pb-5 cursor-pointer h-full">
                        <div className="card1 bg-[#FFFAF1] flex items-center justify-center rounded-t-lg h-[300px] w-full">
                          <Image
                            src={imageUrl}
                            alt={product.title || 'Product'}
                            width={410}
                            height={395}
                            className="mx-auto object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/Images/productimg1.svg';
                            }}
                          />
                        </div>
                        <h3 className="text-[#442D00] text-xl font-semibold mb-2 text-left ps-2 mt-3 primary-font">
                          {product.title || 'Untitled Product'}
                        </h3>
                        <p className="text-gray-700 mb-4 text-left ps-2">
                          {product.short_description || 'No description available.'}
                        </p>
                        <button className="text-sm ps-4 pe-6 py-5 w-full rounded-full primary-color text-white font-medium flex items-center justify-center gap-3 cursor-pointer">
                          <span>View Details</span>
                        </button>
                      </div>
                    </ProductModal>
                  </motion.div>
                );
              })
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;