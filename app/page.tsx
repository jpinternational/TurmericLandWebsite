"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01";
import { AnnouncementProvider } from "@/components/announcement-banner";

import HomePage from "./home/page";
import ProductPage from "./products/page";
import QualityPage from "./quality/page";
import AboutPage from "./aboutservice/page";
import CertificationPage from "./certifications/page";
import ReviewPage from "./reviews/page";
import ContactPage from "./contactus/page";
import FooterPage from "./footer/page";
import Gallery from "./gallery/page";

export default function Home() {
  const revealProps = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1, ease: "easeOut" }
  } as any;

  return (
    <AnnouncementProvider>
      <div className="gradient">
        <Navbar01 />
        <HomePage />
      </div>

      <motion.div {...revealProps} id="products" className="products">
        <ProductPage />
      </motion.div>

      <motion.div {...revealProps} id="aboutus">
        <QualityPage />
      </motion.div>

      <motion.div {...revealProps} id="quality">
        <AboutPage />
      </motion.div>

      <motion.div {...revealProps} id="certifications" className="certify">
        <CertificationPage />
      </motion.div>

      <motion.div {...revealProps}>
        <Gallery />
      </motion.div>

      <motion.div {...revealProps} id="reviews" className="review">
        <ReviewPage />
      </motion.div>

      <motion.div {...revealProps} id="contactus">
        <ContactPage />
      </motion.div>

      <div className="footer">
        <FooterPage />
      </div>

      <motion.a
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        href="https://wa.me/919940835333"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      >
        <img src="/Images/whatsapp.png" alt="WhatsApp" className="w-8 h-8" />
      </motion.a>
    </AnnouncementProvider>
  );
}
