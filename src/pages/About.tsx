import { Link } from 'react-router-dom'
import { Heart, Globe, Users, Target, ArrowRight, MapPin } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Compassion',
    description: 'Human-first, empathy-driven action in everything we do.',
  },
  {
    icon: Target,
    title: 'Trust',
    description: 'Complete transparency in how donations are used and their impact.',
  },
  {
    icon: Users,
    title: 'Dignity',
    description: 'Helping without exploiting or shaming those we serve.',
  },
  {
    icon: Globe,
    title: 'Action',
    description: 'Less talk, more delivery. We focus on tangible outcomes.',
  },
]

const locations = [
  { name: 'Nigeria', description: 'Rural communities and urban centres' },
  { name: 'Jamaica', description: 'Underserved parishes and schools' },
  { name: 'Ghana', description: 'Healthcare facilities and orphanages' },
  { name: 'Kenya', description: 'Remote villages and refugee camps' },
]

export function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-hope-blue/10 via-warm-white to-growth-green/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-hope-blue/10 text-hope-blue text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              Our Story
            </span>
            <h1 className="text-ink mb-6">
              Bridging Surplus and Scarcity with Love
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Greta's Hope Foundation was born from a simple belief: no child should go without 
              the essentials they need to thrive. We collect, pack, and deliver hope to communities 
              across Africa and the Caribbean.
            </p>
          </div>
        </div>
      </section>
      
      {/* Founder Story */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-ink mb-6">Why We Exist</h2>
              <div className="prose prose-lg text-gray-600">
                <p>
                  Every year, millions of items of clothing, medical supplies, and essential goods 
                  are discarded in developed countries while children in other parts of the world 
                  go without basic necessities.
                </p>
                <p>
                  Greta's Hope Foundation was founded to bridge this gap. Named after the 
                  founder's grandmother, who believed in the power of community and giving, 
                  we work tirelessly to redistribute surplus goods to those who need them most.
                </p>
                <p>
                  Our mission is simple: collect unused essentials and deliver them directly 
                  to children and families, restoring dignity and hope one shipment at a time.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-radius-lg bg-gradient-to-br from-hope-blue/20 to-growth-green/20 overflow-hidden">
                {/* Placeholder for founder image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 rounded-full bg-hope-blue/20 flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-12 h-12 text-hope-blue" />
                    </div>
                    <p className="text-gray-500 italic">"Hope is not just a feeling—it's an action."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Values */}
      <section className="section bg-warm-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-ink mb-4">Our Values</h2>
            <p className="text-gray-600 text-lg">
              These principles guide every decision we make and every action we take.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-radius-card p-8 shadow-sm text-center">
                <div className="w-16 h-16 rounded-full bg-hope-blue/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-hope-blue" />
                </div>
                <h3 className="text-xl font-heading text-ink mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Where We Serve */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-ink mb-6">Where We Serve</h2>
              <p className="text-gray-600 text-lg mb-8">
                We work with trusted local partners to ensure donations reach the communities 
                that need them most. Our network spans multiple countries across Africa and 
                the Caribbean.
              </p>
              
              <div className="space-y-4">
                {locations.map((location) => (
                  <div key={location.name} className="flex items-start gap-4 p-4 rounded-lg bg-warm-white">
                    <div className="w-10 h-10 rounded-full bg-hope-blue/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-hope-blue" />
                    </div>
                    <div>
                      <h4 className="font-medium text-ink">{location.name}</h4>
                      <p className="text-sm text-gray-500">{location.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-radius-lg bg-gradient-to-br from-growth-green/20 to-hope-blue/20 overflow-hidden">
                {/* Placeholder for map */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe className="w-32 h-32 text-hope-blue/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* How Donations Are Used */}
      <section className="section bg-ink text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-white mb-6">How Your Donations Are Used</h2>
            <p className="text-gray-300 text-lg mb-12">
              We believe in complete transparency. Here's how we allocate every pound donated.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="p-6 rounded-radius-card bg-white/5 border border-white/10">
                <div className="text-4xl font-heading text-hope-gold mb-2">85%</div>
                <div className="text-white font-medium mb-1">Programs</div>
                <div className="text-sm text-gray-400">Direct aid and logistics</div>
              </div>
              <div className="p-6 rounded-radius-card bg-white/5 border border-white/10">
                <div className="text-4xl font-heading text-hope-gold mb-2">10%</div>
                <div className="text-white font-medium mb-1">Operations</div>
                <div className="text-sm text-gray-400">Administration and overhead</div>
              </div>
              <div className="p-6 rounded-radius-card bg-white/5 border border-white/10">
                <div className="text-4xl font-heading text-hope-gold mb-2">5%</div>
                <div className="text-white font-medium mb-1">Fundraising</div>
                <div className="text-sm text-gray-400">Growth and awareness</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-ink mb-6">Join Our Mission</h2>
            <p className="text-gray-600 text-lg mb-8">
              Whether you donate, volunteer, or simply spread the word — every action helps 
              us restore dignity and hope to those who need it most.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/donate" className="btn btn-primary">
                <Heart className="w-5 h-5" />
                Donate Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
