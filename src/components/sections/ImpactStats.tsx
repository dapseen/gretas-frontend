import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const stats = [
  {
    value: '47M+',
    label: 'Children Reached',
    description: 'Lives touched through our programs',
  },
  {
    value: '150K+',
    label: 'Items Distributed',
    description: 'Clothing and supplies delivered',
  },
  {
    value: '12',
    label: 'Countries',
    description: 'Communities we serve',
  },
]

export function ImpactStats() {
  return (
    <section className="section bg-warm-white">
      <div className="container">
        {/* Intro block */}
        <div className="max-w-3xl mb-12">
          <h2 className="text-ink mb-4">Restoring dignity and hope around the globe</h2>
          <p className="text-gray-600 text-lg mb-6">
            Since our founding, we have demonstrated that delivering essential items directly to
            communities in need is the most effective way to restore hope. We work with local
            partners to ensure donations reach children and families who need them most.
          </p>
          <Link
            to="/impact"
            className="inline-flex items-center gap-2 text-hope-blue font-medium hover:text-deep-blue transition-colors group"
          >
            See Our Impact
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Did you know? */}
        <h3 className="text-xl font-heading text-ink mb-8">Did you know?</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-radius-card bg-white shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-hope-blue/30 to-growth-green/30" />
              <div className="p-6">
                <div className="text-4xl font-heading text-hope-blue mb-2">{stat.value}</div>
                <div className="text-lg font-medium text-ink mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
