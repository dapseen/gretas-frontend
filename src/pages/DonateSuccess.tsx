import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle, Heart, ArrowRight, Share2 } from 'lucide-react'

export function DonateSuccess() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')
  
  return (
    <section className="section min-h-[80vh] flex items-center">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 rounded-full bg-growth-green/10 flex items-center justify-center mx-auto mb-8 animate-fade-in">
            <CheckCircle className="w-14 h-14 text-growth-green" />
          </div>
          
          {/* Heading */}
          <h1 className="text-ink mb-4 animate-slide-up">
            Thank You for Your Generosity!
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 animate-slide-up animate-delay-100">
            Your donation has been received successfully. Together, we're making a real 
            difference in the lives of children and families in need.
          </p>
          
          {/* Confirmation Details */}
          <div className="bg-warm-white rounded-radius-lg p-8 mb-8 animate-slide-up animate-delay-200">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-hope-blue" />
              <span className="text-lg font-medium text-ink">Donation Confirmed</span>
            </div>
            <p className="text-gray-600 mb-4">
              A confirmation email with your receipt has been sent to your email address.
            </p>
            {sessionId && (
              <p className="text-sm text-gray-500">
                Reference: {sessionId.slice(0, 20)}...
              </p>
            )}
          </div>
          
          {/* What Happens Next */}
          <div className="text-left bg-white rounded-radius-lg shadow-lg p-8 mb-8 animate-slide-up animate-delay-300">
            <h3 className="font-heading text-xl text-ink mb-4">What Happens Next</h3>
            <ol className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-hope-blue text-white flex items-center justify-center flex-shrink-0 text-sm font-medium">
                  1
                </span>
                <div>
                  <p className="font-medium text-ink">Your donation is processed</p>
                  <p className="text-sm text-gray-600">We securely process your payment through Stripe.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-hope-blue text-white flex items-center justify-center flex-shrink-0 text-sm font-medium">
                  2
                </span>
                <div>
                  <p className="font-medium text-ink">Items are purchased or allocated</p>
                  <p className="text-sm text-gray-600">Your funds help us acquire essential supplies.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-hope-blue text-white flex items-center justify-center flex-shrink-0 text-sm font-medium">
                  3
                </span>
                <div>
                  <p className="font-medium text-ink">Deliveries are made</p>
                  <p className="text-sm text-gray-600">Items reach children and families who need them most.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-growth-green text-white flex items-center justify-center flex-shrink-0 text-sm font-medium">
                  4
                </span>
                <div>
                  <p className="font-medium text-ink">You receive updates</p>
                  <p className="text-sm text-gray-600">We'll share impact stories showing how your donation helps.</p>
                </div>
              </li>
            </ol>
          </div>
          
          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4 animate-slide-up animate-delay-400">
            <Link to="/impact" className="btn btn-primary">
              See Our Impact
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button 
              className="btn btn-secondary"
              onClick={() => {
                navigator.share?.({
                  title: "I just donated to Greta's Hope Foundation",
                  text: "Join me in supporting children and families in need!",
                  url: window.location.origin,
                }) || navigator.clipboard.writeText(window.location.origin)
              }}
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
