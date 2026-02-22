import React, { useState } from "react";
import { Modal, ModalTrigger, ModalBody, ModalContent, ModalFooter, useModal } from "@/components/ui/animated-modal";

const ModalFooterContent = ({ productTitle }: { productTitle: string }) => {
  const { setOpen } = useModal();

  return (
    <ModalFooter className="p-4 bg-white border-t border-gray-100 flex gap-3">
      <a
        href={`https://wa.me/919940835333?text=I'm interested in ${productTitle}`}
        target="_blank"
        className="flex-1 text-center bg-green-600 text-white py-3 px-4 rounded-full font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
      >
        <span>Enquire on WhatsApp</span>
      </a>

      <button
        onClick={() => {
          setOpen(false);
          setTimeout(() => {
            document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' });
          }, 300);
        }}
        className="flex-1 bg-[#442D00] text-white py-3 px-4 rounded-full font-medium hover:opacity-90 transition-opacity"
      >
        Enquire Now
      </button>
    </ModalFooter>
  );
};

export default function ProductModal({
  product,
  children,
}: {
  product: {
    title: string;
    price: number;
    images: string[];
    description: string;
    sizes: string[];
    howToUse: string;
    ingredients: string;
  };
  children: React.ReactNode;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const words = product.description.split(" ");
  const isLong = words.length > 50;
  const displayedDescription = isExpanded || !isLong
    ? product.description
    : words.slice(0, 50).join(" ") + "...";

  return (
    <>
      <Modal>
        <ModalTrigger>
          <div className="cursor-pointer w-full h-full">
            {children}
          </div>
        </ModalTrigger>
        <ModalBody className="md:max-w-[500px] lg:max-w-[600px] h-[85vh]">
          <ModalContent className="overflow-y-auto p-0 scrollbar-hide">
            {/* Top – Image */}
            <div className="w-full h-[300px] bg-[#FFFAF1] flex items-center justify-center">
              <img
                src={product.images[0]}
                alt={product.title}
                className="max-h-full w-auto object-contain p-6"
              />
            </div>

            {/* Content – Title + Description */}
            <div className="p-6 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-[#442D00] primary-font">
                {product.title}
              </h2>
              <div className="text-gray-700 text-base leading-relaxed">
                <p>
                  {displayedDescription}
                </p>
                {isLong && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2 text-[#442D00] font-medium hover:underline focus:outline-none"
                  >
                    {isExpanded ? "Show Less" : "Show More"}
                  </button>
                )}
              </div>
            </div>
          </ModalContent>

          {/* Sticky Footer – Buttons */}
          <ModalFooterContent productTitle={product.title} />
        </ModalBody>
      </Modal>
    </>
  );
}