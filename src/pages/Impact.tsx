import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, ArrowRight, Heart } from 'lucide-react'
import { postsApi, type PostListItem } from '../lib/api'

function formatCategory(category: string): string {
  return category.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export function Impact() {
  const [projects, setProjects] = useState<PostListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    postsApi
      .list('project')
      .then((data) => {
        if (!cancelled) {
          setProjects(data)
          setError(null)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load projects')
          setProjects([])
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-growth-green/10 via-warm-white to-hope-blue/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-growth-green/10 text-growth-green text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              Real Stories, Real Impact
            </span>
            <h1 className="text-ink mb-6">
              See How Your Donations Change Lives
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Every donation, big or small, makes a difference. Here are the stories of hope 
              and transformation made possible by your generosity.
            </p>
          </div>
        </div>
      </section>
      
      {/* Stories Grid */}
      <section className="section">
        <div className="container">
          {loading && (
            <div className="text-gray-500 py-12 text-center">
              Loading projects…
            </div>
          )}

          {error && (
            <div className="text-compassion-red/90 py-6 text-center">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((story) => (
                <article key={story.id} className="card group">
                  <div className="aspect-[16/10] bg-gradient-to-br from-hope-blue/20 to-growth-green/20 relative overflow-hidden">
                    {story.coverImage && (
                      <img
                        src={story.coverImage}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs font-medium text-hope-blue">
                      {formatCategory(story.category)}
                    </span>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <Calendar className="w-4 h-4" />
                      {new Date(story.publishedAt).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>
                    
                    <h3 className="text-lg font-heading text-ink mb-2 group-hover:text-hope-blue transition-colors">
                      <Link to={`/impact/${story.slug}`}>
                        {story.title}
                      </Link>
                    </h3>
                    
                    {story.excerpt && (
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {story.excerpt}
                      </p>
                    )}
                    
                    <Link 
                      to={`/impact/${story.slug}`}
                      className="inline-flex items-center gap-2 text-hope-blue text-sm font-medium hover:text-deep-blue transition-colors group/link"
                    >
                      Read full story
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* CTA */}
      <section className="section bg-hope-blue text-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-white mb-6">Be Part of the Next Story</h2>
            <p className="text-blue-100 text-lg mb-8">
              Your donation today could be the next story of hope and transformation. 
              Join us in making a difference.
            </p>
            <Link to="/donate" className="btn btn-gold">
              <Heart className="w-5 h-5" />
              Donate Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
