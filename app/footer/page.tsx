import React from "react";
import "./page.css";
import { MessageCircle, Phone } from "lucide-react";

const FooterPage = () => {
  return (
    <div className="w-full mt-10 md:mt-10">
      <div className="container mx-auto px-6 text-center pt-0 md:py-24 mb-24">
        <img
          src="/Images/footeer-image.svg"
          alt="Turmericland"
          className="w-full h-auto"
        />
      </div>

      {/* Footer Main Sections */}
      <div className="container mx-auto px-6 pb-10 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Section 1: Company Details */}
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-[#442D00] primary-font">Turmericland</h3>
            <div className="space-y-3">
              <p className="text-gray-600 text-base leading-relaxed">
                Bringing you the finest turmeric products sourced from India’s renowned Turmeric City since 2015.
              </p>
              <div className="flex flex-col gap-2">
                <a href="mailto:sales@turmericland.com" className="text-base font-medium hover:underline text-[#442D00]">
                  sales@turmericland.com
                </a>
                <a href="tel:+919940835333" className="text-base font-medium hover:underline text-[#442D00]">
                  +91 99408 35333
                </a>
                <p className="text-base font-medium text-[#442D00] mt-2">
                  457/1 Muthampalayam, Erode, Tamilnadu, India 638 009
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div className="flex md:justify-center">
            <div className="space-y-6 text-left">
              <h3 className="text-xl font-bold text-[#442D00] primary-font">Quick Links</h3>
              <ul className="flex flex-col gap-y-3">
                <li><a href="/" className="text-base text-gray-600 hover:text-[#442D00] transition-colors">Home</a></li>
                <li><a href="#products" className="text-base text-gray-600 hover:text-[#442D00] transition-colors">Products</a></li>
                <li><a href="#aboutus" className="text-base text-gray-600 hover:text-[#442D00] transition-colors">About Us</a></li>
                <li><a href="#gallery" className="text-base text-gray-600 hover:text-[#442D00] transition-colors">Gallery</a></li>
                <li><a href="#contactus" className="text-base text-gray-600 hover:text-[#442D00] transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>

          {/* Section 3: Social Handles */}
          <div className="flex md:justify-end">
            <div className="space-y-6 text-left">
              <h3 className="text-xl font-bold text-[#442D00] primary-font">Follow Us</h3>
              <div className="flex gap-4 justify-start">
                <a href="https://wa.me/919940835333" target="_blank" className="p-3 bg-neutral-100 rounded-full hover:bg-neutral-200 transition-colors text-neutral-600 hover:text-[#442D00]">
                  <MessageCircle className="w-5 h-5 stroke-[1.5]" />
                </a>
                <a href="tel:+919940835333" className="p-3 bg-neutral-100 rounded-full hover:bg-neutral-200 transition-colors text-neutral-600 hover:text-[#442D00]">
                  <Phone className="w-5 h-5 stroke-[1.5]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Line */}
      <div
        className="py-4 text-sm text-white text-center"
        style={{
          background: "linear-gradient(to right, #AA7100 0%, #442D00 100%)",
        }}
      >
        © 2026 Turmericland — All Rights Reserved.
      </div>
    </div>
  );
};

export default FooterPage;