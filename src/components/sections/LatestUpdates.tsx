import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar } from 'lucide-react'
import { postsApi, type PostListItem } from '../../lib/api'

export function LatestUpdates() {
  const [updates, setUpdates] = useState<PostListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    postsApi
      .list('blog')
      .then((data) => {
        if (!cancelled) {
          setUpdates(data.slice(0, 6))
          setError(null)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load updates')
          setUpdates([])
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
    <section className="section">
      <div className="container">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h2 className="text-ink mb-2">The Latest</h2>
            <p className="text-gray-600">News and updates from our work across Africa and the Caribbean.</p>
          </div>
          <Link
            to="/impact"
            className="inline-flex items-center gap-2 text-hope-blue font-medium hover:text-deep-blue transition-colors group"
          >
            See more
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {loading && (
          <div className="text-gray-500 py-12 text-center">
            Loading latest updates…
          </div>
        )}

        {error && (
          <div className="text-compassion-red/90 py-6 text-center">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {updates.map((update) => (
              <article key={update.id} className="card group">
                <div className="aspect-[16/10] bg-gradient-to-br from-hope-blue/20 to-growth-green/20 relative overflow-hidden">
                  {update.coverImage && (
                    <img
                      src={update.coverImage}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4" />
                    {new Date(update.publishedAt).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>

                  <h3 className="text-lg font-heading text-ink mb-2 group-hover:text-hope-blue transition-colors">
                    <Link to={`/impact/${update.slug}`}>{update.title}</Link>
                  </h3>

                  {update.excerpt && (
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{update.excerpt}</p>
                  )}

                  <Link
                    to={`/impact/${update.slug}`}
                    className="inline-flex items-center gap-2 text-hope-blue text-sm font-medium hover:text-deep-blue transition-colors group/link"
                  >
                    Read more
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
