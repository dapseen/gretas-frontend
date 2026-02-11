import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'

const ROTATING_WORDS = ['hope', 'dignity', 'a brighter future']

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ROTATING_WORDS.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden -mt-20 pt-20">
      {/* Full-width background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      />

      {/* Faded overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      {/* Left-aligned content */}
      <div className="relative z-10 flex flex-col items-start justify-center px-4 sm:px-6 container mx-auto">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-heading font-normal leading-tight mb-6 max-w-4xl text-left">
          Every child deserves{' '}
          <span className="inline-block min-w-[18ch] text-hope-gold">
            {ROTATING_WORDS[activeIndex]}
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed text-left">
          We bridge surplus and scarcity by collecting unused essentials and delivering them
          directly to children and families who need them most across Africa and the Caribbean.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/donate"
            className="btn btn-gold group bg-hope-gold hover:bg-hope-gold/80 text-ink border-0"
          >
            <Heart className="w-5 h-5" />
            Donate Now
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex items-center gap-8 text-sm text-white/80">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-growth-green" />
            Registered Charity In The UK
          </div>
        </div>
      </div>
    </section>
  )
}
