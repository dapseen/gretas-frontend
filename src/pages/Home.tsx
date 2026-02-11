import { Hero } from '../components/sections/Hero'
import { ExploreMore } from '../components/sections/ExploreMore'
import { ImpactStats } from '../components/sections/ImpactStats'
import { ImpactPillars } from '../components/sections/ImpactPillars'
import { SuccessStories } from '../components/sections/SuccessStories'
import { TestimonialQuote } from '../components/sections/TestimonialQuote'
import { LatestUpdates } from '../components/sections/LatestUpdates'
import { CallToAction } from '../components/sections/CallToAction'
import { NewsletterSignup } from '../components/sections/NewsletterSignup'

export function Home() {
  return (
    <>
      <Hero />
      <ExploreMore />
      <ImpactStats />
      <ImpactPillars />
      <SuccessStories />
      <TestimonialQuote />
      <LatestUpdates />
      <CallToAction />
      <NewsletterSignup />
    </>
  )
}
