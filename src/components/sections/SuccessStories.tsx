import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { PostListItem } from '../../lib/api'
import { postsApi } from '../../lib/api'

export function SuccessStories() {
  const [stories, setStories] = useState<PostListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    postsApi
      .list('success_story')
      .then((data) => {
        if (!cancelled) {
          setStories(data.slice(0, 6))
          setError(null)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load stories')
          setStories([])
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
    <section className="section bg-ink text-white overflow-hidden">
      <div className="container mb-12">
        <h2 className="text-white mb-2">Success Stories</h2>
        <p className="text-gray-400 max-w-2xl">
          Real impact from your donations — real lives changed across Africa and the Caribbean.
        </p>
      </div>

      {loading && (
        <div className="container text-gray-400 py-12 text-center">
          Loading success stories…
        </div>
      )}

      {error && (
        <div className="container text-compassion-red/90 py-6 text-center">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="overflow-x-auto pb-8 scroll-smooth snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
            <div className="flex gap-6 min-w-max md:min-w-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:container md:max-w-7xl md:mx-auto md:px-6">
              {stories.map((story) => (
                <Link
                  key={story.id}
                  to={`/impact/${story.slug}`}
                  className="flex-shrink-0 w-[280px] sm:w-auto bg-white/5 rounded-radius-card overflow-hidden hover:bg-white/10 transition-colors group"
                >
                  <div className="aspect-[3/4] bg-gradient-to-br from-hope-blue/30 to-growth-green/30 relative overflow-hidden">
                    {story.coverImage && (
                      <img
                        src={story.coverImage}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-400 mb-2">
                      {new Date(story.publishedAt).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </div>
                    <h3 className="text-lg font-heading text-white group-hover:text-hope-gold transition-colors">
                      {story.title}
                    </h3>
                    {story.excerpt && (
                      <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                        {story.excerpt}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-2 text-hope-blue text-sm font-medium mt-4 group-hover:gap-3 transition-all">
                      Read story
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="container text-center mt-8">
            <Link
              to="/impact"
              className="inline-flex items-center gap-2 text-hope-gold font-medium hover:text-hope-gold/80 transition-colors"
            >
              View all success stories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </>
      )}
    </section>
  )
}
