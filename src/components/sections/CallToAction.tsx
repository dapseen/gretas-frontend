import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'

export function CallToAction() {
  return (
    <section className="section bg-gradient-to-br from-hope-blue to-deep-blue text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-hope-gold/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-8">
            <Heart className="w-10 h-10 text-hope-gold" />
          </div>
          
          <h2 className="text-white mb-6">
            Join Us in Making a Difference
          </h2>
          
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Your support helps us restore dignity and hope to children and families across Africa 
            and the Caribbean. Together, we can bridge the gap between surplus and scarcity.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/donate" className="btn btn-gold group">
              <Heart className="w-5 h-5" />
              Donate Now
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/about" className="btn bg-white/10 text-white border-2 border-white/30 hover:bg-white/20">
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
