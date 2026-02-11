import { useState } from 'react'

export function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 500)
  }

  return (
    <section className="section bg-warm-white">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-ink mb-4">Sign up to receive the latest updates</h2>
          <p className="text-gray-600 mb-8">
            Get news and stories about our work delivered to your inbox.
          </p>

          {submitted ? (
            <p className="text-growth-green font-medium py-8">
              Thank you for signing up! We will keep you updated.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-ink mb-1">
                    First Name <span className="text-compassion-red">*</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-radius-button border border-gray-200 focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-ink mb-1">
                    Last Name <span className="text-compassion-red">*</span>
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-radius-button border border-gray-200 focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors"
                    placeholder="Last name"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
                  Email Address <span className="text-compassion-red">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-radius-button border border-gray-200 focus:border-hope-blue focus:ring-2 focus:ring-hope-blue/20 outline-none transition-colors"
                  placeholder="Email"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full sm:w-auto"
              >
                {loading ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
