import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'
import { supabase } from '../lib/supabase'
import { demoReviews } from '../lib/demoData'
import type { Review } from '../lib/types'

/**
 * Homepage "What neighbors say" band — features published client reviews.
 * Pulls from Supabase when configured, otherwise the seeded demo review.
 * Renders nothing if there are no published reviews yet.
 */
export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([])

  useEffect(() => {
    async function load() {
      if (supabase) {
        const { data } = await supabase
          .from('reviews')
          .select('*')
          .eq('status', 'published')
          .order('created_at', { ascending: false })
          .limit(3)
        setReviews((data as Review[]) ?? [])
      } else {
        setReviews(demoReviews.filter((r) => r.status === 'published').slice(0, 3))
      }
    }
    void load()
  }, [])

  if (reviews.length === 0) return null

  return (
    <section className="stripes-soft border-y border-forest/10 py-24">
      <div className="container-x">
        <Reveal className="max-w-xl">
          <p className="eyebrow">What neighbors say</p>
          <h2 className="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Trusted around the neighborhood.
          </h2>
        </Reveal>

        <div className={`mt-12 grid gap-6 ${reviews.length > 1 ? 'md:grid-cols-3' : ''}`}>
          {reviews.map((r, i) => (
            <Reveal
              key={r.id}
              delay={i * 100}
              className={`card flex flex-col p-8 ${reviews.length === 1 ? 'md:max-w-2xl' : ''}`}
            >
              <span className="text-gold-dark"><Icon name="quote" size={32} /></span>
              <blockquote className="mt-3 flex-1 font-display text-2xl leading-snug text-forest">
                {r.body}
              </blockquote>
              <div className="mt-6 flex items-center justify-between">
                <figcaption>
                  <span className="block font-medium text-forest">{r.author}</span>
                  {r.location && <span className="text-sm text-forest/55">{r.location}</span>}
                </figcaption>
                <span className="inline-flex gap-0.5 text-gold" aria-label={`${r.rating} out of 5`}>
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Icon key={s} name="star" size={16} style={{ fill: 'currentColor' }} />
                  ))}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <Link to="/reviews" className="link-arrow mt-10 text-base">
            Read all reviews <Icon name="arrow-right" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
