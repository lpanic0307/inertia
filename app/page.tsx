"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface GalleryImage {
  id: number;
  src: string;
  width: number;
  height: number;
}

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [carouselImages, setCarouselImages] = useState<string[]>([]);
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);

  // Generate gallery images using Picsum Photos API
  useEffect(() => {
    const generateImages = () => {
      const images: GalleryImage[] = [];
      const imageCount = 24; // Number of images to display
      
      for (let i = 1; i <= imageCount; i++) {
        // Vary image dimensions for a more dynamic masonry layout
        const widths = [400, 500, 600, 700];
        const heights = [600, 700, 500, 800];
        const width = widths[Math.floor(Math.random() * widths.length)];
        const height = heights[Math.floor(Math.random() * heights.length)];
        
        images.push({
          id: i,
          src: `https://picsum.photos/seed/juhi${i}/${width}/${height}`,
          width,
          height,
        });
      }
      
      setGalleryImages(images);
      setLoading(false);
    };

    generateImages();
  }, []);

  // Generate carousel images (black and white)
  useEffect(() => {
    const carouselCount = 8; // Number of carousel images
    const images: string[] = [];
    
    for (let i = 1; i <= carouselCount; i++) {
      images.push(`https://picsum.photos/seed/carousel${i}/1200/600`);
    }
    
    setCarouselImages(images);
  }, []);

  // Auto-rotate carousel
  useEffect(() => {
    if (carouselImages.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentCarouselIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-light tracking-wide">
              Juhi Patel
            </Link>
            <div className="flex gap-8">
              <Link
                href="/"
                className="text-sm uppercase tracking-wider text-white border-b border-white"
              >
                Portfolio
              </Link>
              <Link
                href="/about"
                className="text-sm uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-24">
        {/* iqshly Button */}
        <div className="flex justify-center items-center py-6">
          <button className="px-[13.5rem] py-[6.75rem] md:px-[15.75rem] md:py-[7.875rem] text-[11.25rem] md:text-[13.5rem] font-medium tracking-wide border-[6px] border-white bg-[radial-gradient(circle_at_center,_#FFD700_0%,_#5C0000_50%,_#3D0000_100%)] text-white hover:opacity-90 transition-opacity shadow-[inset_0_0_0_6px_rgb(0,0,0)] font-[var(--font-playfair)]">
            <span className="inline-flex items-center">
              ish
              <svg
                className="inline-block w-[1em] h-[1.3em] -ml-2 text-white"
                viewBox="0 -20 100 130"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g transform="rotate(-45 50 50)">
                  {/* Complete heart-shaped lowercase q body */}
                  <path
                    d="M50 40 C35 30, 20 37, 20 55 C20 70, 50 93, 50 93 C50 93, 80 70, 80 55 C80 37, 65 30, 50 40 Z"
                    fill="none"
                    stroke="white"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Lowercase q leg/descender - extends down from bottom right and curves right */}
                  <path
                    d="M68 93 L70 100 Q72 110, 75 118 Q78 125, 82 130"
                    fill="none"
                    stroke="white"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
              ly
            </span>
          </button>
        </div>

        {/* Carousel Section */}
        <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
          {carouselImages.length > 0 && (
            <>
              <div className="relative w-full h-full">
                {carouselImages.map((src, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      index === currentCarouselIndex ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`Carousel image ${index + 1}`}
                      fill
                      className="object-cover"
                      style={{ filter: "grayscale(100%)" }}
                      priority={index === 0}
                    />
                  </div>
                ))}
              </div>
              
              {/* Carousel Indicators */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentCarouselIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentCarouselIndex
                        ? "w-8 bg-white"
                        : "w-2 bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={() =>
                  setCurrentCarouselIndex(
                    (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
                  )
                }
                className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
                aria-label="Previous image"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={() =>
                  setCurrentCarouselIndex((prev) => (prev + 1) % carouselImages.length)
                }
                className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-colors z-10"
                aria-label="Next image"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}
        </section>
        {/* Hero Section */}
        <section className="text-center py-20 md:py-32 px-6">
          <div className="flex justify-center mb-8">
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-white/20">
              <Image
                src="/cute cat.jpg"
                alt="Juhi Patel"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4">
            Juhi Patel
          </h1>
          <p className="text-sm md:text-base text-gray-400 uppercase tracking-widest">
            Photography
          </p>
        </section>

        {/* Gallery Section */}
        <section className="px-4 md:px-8 pb-20">
          {loading ? (
            <div className="flex justify-center items-center min-h-[400px]">
              <div className="text-gray-400">Loading gallery...</div>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
              {galleryImages.map((image) => (
                <div
                  key={image.id}
                  className="relative break-inside-avoid mb-4 group cursor-pointer overflow-hidden bg-gray-900"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative w-full" style={{ aspectRatio: `${image.width}/${image.height}` }}>
                    <Image
                      src={image.src}
                      alt={`Gallery image ${image.id}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="text-center py-12 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Juhi Patel. All rights reserved.</p>
        </footer>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl hover:text-gray-400 transition-colors z-10"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            ×
          </button>
          <div className="relative max-w-7xl max-h-[90vh] w-full h-full">
            <Image
              src={selectedImage.src}
              alt={`Gallery image ${selectedImage.id}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </div>
  );
}
