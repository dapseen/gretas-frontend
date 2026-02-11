import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { projects } from '../../lib/data'

export function ExploreMore() {
  const displayProjects = projects.slice(0, 6)

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h2 className="text-ink mb-2">Explore More</h2>
            <p className="text-gray-600">Projects and programs we support across Africa and the Caribbean.</p>
          </div>
          <Link
            to="/impact"
            className="inline-flex items-center gap-2 text-hope-blue font-medium hover:text-deep-blue transition-colors group"
          >
            See all projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.map((project) => (
            <Link
              key={project.id}
              to="/impact"
              className="card group block overflow-hidden"
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-gradient-to-br from-hope-blue/20 to-growth-green/20">
                {project.coverImage ? (
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <h3 className="absolute bottom-4 left-4 right-4 text-white font-heading text-lg leading-tight group-hover:underline">
                  {project.title}
                </h3>
              </div>
              <div className="p-4">
                <span className="text-sm text-gray-500">{project.location}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
