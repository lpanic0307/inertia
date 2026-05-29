"use client";

import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-sunrise text-stone-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-30 bg-white/40 backdrop-blur-md border-b border-stone-900/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-light tracking-wide">
              Juhi Patel
            </Link>
            <div className="flex gap-8">
              <Link
                href="/"
                className="text-sm uppercase tracking-wider text-stone-600 hover:text-stone-900 transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="/about"
                className="text-sm uppercase tracking-wider text-stone-900 border-b border-stone-900"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-24">
        {/* Hero Section */}
        <section className="text-center py-16 md:py-24 px-6">
          <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-4">
            About
          </h1>
          <p className="text-sm md:text-base text-stone-700 uppercase tracking-widest">
            The Story Behind the Lens
          </p>
        </section>

        {/* Bio Section */}
        <section className="max-w-4xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
            <div className="relative w-full aspect-square rounded-sm shadow-lg overflow-hidden">
              <Image
                src="/cute cat.jpg"
                alt="Juhi Patel"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight">
                Juhi Patel
              </h2>
              <div className="space-y-4 text-stone-800 leading-relaxed">
                <p>
                  Juhi Patel is a passionate photographer with an eye for capturing the extraordinary 
                  in the ordinary. With over a decade of experience behind the lens, Juhi has developed 
                  a distinctive style that blends technical precision with emotional depth.
                </p>
                <p>
                  Her journey in photography began as a way to document the world around her, but quickly 
                  evolved into a profound passion for storytelling through imagery. Specializing in portrait, 
                  landscape, and documentary photography, Juhi has a unique ability to find beauty in 
                  unexpected places and moments.
                </p>
                <p>
                  Juhi's work has been featured in numerous exhibitions and publications, earning recognition 
                  for her ability to capture authentic moments and emotions. Whether photographing intimate 
                  portraits or sweeping landscapes, she approaches each project with dedication and a fresh 
                  perspective.
                </p>
                <p>
                  Based globally but available for assignments worldwide, Juhi continues to explore new 
                  techniques and perspectives, always pushing the boundaries of her craft. Her commitment 
                  to excellence and her genuine love for photography shines through in every frame.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-stone-900/15">
            <div>
              <h3 className="text-lg font-light mb-3 uppercase tracking-wider">Specialization</h3>
              <p className="text-stone-700 text-sm leading-relaxed">
                Portraits, Landscapes, Documentary, Street Photography, Event Coverage
              </p>
            </div>
            <div>
              <h3 className="text-lg font-light mb-3 uppercase tracking-wider">Approach</h3>
              <p className="text-stone-700 text-sm leading-relaxed">
                Natural light photography with a focus on authentic moments and emotional storytelling
              </p>
            </div>
            <div>
              <h3 className="text-lg font-light mb-3 uppercase tracking-wider">Experience</h3>
              <p className="text-stone-700 text-sm leading-relaxed">
                10+ years of professional photography experience across multiple genres and styles
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-12 text-stone-700 text-sm border-t border-stone-900/15">
          <p>© {new Date().getFullYear()} Juhi Patel. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}

