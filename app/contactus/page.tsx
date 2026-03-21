"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";

const ContactPage = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    const formData = new FormData(formRef.current);

    try {
      const response = await fetch("https://formspree.io/f/xojnwnyz", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        toast.success("Message Sent 🎉");
        formRef.current.reset();
      } else {
        const data = await response.json();
        toast.error(data?.error || "Failed to send message");
      }
    } catch {
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page w-full mt-12">
      <div className="container mx-auto px-6 md:px-12 py-16">
        {/* Heading */}
        <h2 className="text-center tracking-tight leading-tight max-w-3xl mx-auto text-4xl md:text-5xl primary-font text-[#442D00]">
          Contact Us for Product Enquiries
        </h2>
        <p className="max-w-2xl mx-auto text-center leading-relaxed text-base mt-3 text-gray-700">
          We’re here to answer your questions and provide the right solutions for your business needs.
        </p>

        {/* GRID SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center items-start">
            <p className="text-sm text-gray-600 mb-1 font-medium">Contact Us</p>
            <h3 className="text-xl font-medium text-[#1E1E1E] mb-2 primary-font">
              sales@turmericland.com
            </h3>
            <p className="text-gray-700 text-base leading-relaxed mb-4 mt-4 max-w-md">
              Partner with a team that delivers purity, precision, and trust — from our farms to your markets.
            </p>
            <h3 className="text-xl font-medium text-[#1E1E1E] mb-2 primary-font mt-4">
              Physical Address
            </h3>
            <address className="not-italic">
              <p className="text-gray-700 text-base leading-relaxed mb-8 max-w-md">
                457/1 Muthampalayam, Erode, Tamilnadu, India 638 009
              </p>
            </address>

            {/* SOCIAL CARDS */}
            <div className="space-y-4 w-full">
              {/* WhatsApp */}
              <a
                href="https://wa.me/919940835333" // 👈 direct chat link
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-[#F8F8F8] rounded-xl p-4 transition hover:bg-[#F0F0F0]"
              >
                <div className="flex items-center gap-4">
                  <Image src="/Images/whatsapp.svg" alt="WhatsApp" width={40} height={40} />
                  <div>
                    <p className="text-sm text-gray-500">WhatsApp</p>
                    <h4 className="font-semibold text-[#1E1E1E]">+91 99408 35333</h4>
                  </div>
                </div>
                <div className="p-2 bg-white rounded-md">
                  <Image src="/Images/arrow.svg" alt="arrow" width={20} height={20} />
                </div>
              </a>

              {/* Call */}
              <a
                href="tel:+919940835333" // 👈 directly starts a call
                className="flex items-center justify-between bg-[#F8F8F8] rounded-xl p-4 transition hover:bg-[#F0F0F0]"
              >
                <div className="flex items-center gap-4">
                  <Image src="/Images/call.svg" alt="Call" width={40} height={40} />
                  <div>
                    <p className="text-sm text-gray-500">Call</p>
                    <h4 className="font-semibold text-[#1E1E1E]">+91 99408 35333</h4>
                  </div>
                </div>
                <div className="p-2 bg-white rounded-md">
                  <Image src="/Images/arrow.svg" alt="arrow" width={20} height={20} />
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN (FORM) */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 bg-[#F8F8F8] rounded-2xl p-8"
          >
            <h3 className="text-xl font-semibold text-[#1E1E1E] mb-4">
              Let’s get in touch
            </h3>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full rounded-xl border border-[#E7EAEC] bg-white px-4 py-3 text-sm focus:outline-none h-16"
              required
            />
            <input
              type="text"
              name="business"
              placeholder="Business Name"
              className="w-full rounded-xl border border-[#E7EAEC] bg-white px-4 py-3 text-sm focus:outline-none h-16"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full rounded-xl border border-[#E7EAEC] bg-white px-4 py-3 text-sm focus:outline-none h-16"
              required
            />
            <input
              type="text"
              name="contact_number"
              placeholder="Contact Number"
              className="w-full rounded-xl border border-[#E7EAEC] bg-white px-4 py-3 text-sm focus:outline-none h-16"
              required
            />
            <textarea
              name="message"
              placeholder="What product you're looking for?"
              rows={3}
              className="w-full rounded-xl border border-[#E7EAEC] bg-white px-4 py-3 text-sm focus:outline-none h-24"
              required
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-[#AA7100] to-[#442D00] text-white rounded-lg py-4 font-medium flex items-center justify-center gap-2 transition-all primary-font mt-4 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? "Sending..." : "Send Enquiry"}
              {!isSubmitting && <Image src="/Images/rightarrow.svg" alt="arrow" width={20} height={20} />}
            </button>
          </form>
        </div>
      </div>
    </div >
  );
};

export default ContactPage;