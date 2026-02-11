import { Link } from 'react-router-dom'
import { Package, Heart, Users, ArrowRight } from 'lucide-react'

const pillars = [
  {
    icon: Package,
    title: 'Hope',
    description:
      'We gather clothing, medical supplies, and essential items from generous donors and deliver them to children in need.',
    link: '/donate',
    linkText: 'Learn More',
  },
  {
    icon: Heart,
    title: 'Dignity',
    description:
      'Volunteers carefully sort and package items with love and care, ensuring every family receives quality essentials.',
    link: '/impact',
    linkText: 'Learn More',
  },
  {
    icon: Users,
    title: 'Community',
    description:
      'Local partners across Africa and the Caribbean ensure items reach children and families who need them most.',
    link: '/about',
    linkText: 'Learn More',
  },
]

export function ImpactPillars() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-ink mb-4">Support our work for</h2>
          <p className="text-gray-600 text-lg">
            Every child deserves hope, dignity, and a brighter future. Here is how we deliver it.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="group">
              <div className="overflow-hidden rounded-radius-card shadow-sm">
                <div className="aspect-[5/6] bg-gradient-to-br from-hope-blue/20 via-growth-green/10 to-hope-gold/20" />
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-hope-blue/10 text-hope-blue text-xs font-medium mb-4">
                    Our Impact
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-hope-blue/10 flex items-center justify-center mb-4">
                    <pillar.icon className="w-6 h-6 text-hope-blue" />
                  </div>
                  <h3 className="text-xl font-heading text-ink mb-3">{pillar.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{pillar.description}</p>
                  <Link
                    to={pillar.link}
                    className="inline-flex items-center gap-2 text-hope-blue text-sm font-medium hover:text-deep-blue transition-colors group/link"
                  >
                    {pillar.linkText}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
