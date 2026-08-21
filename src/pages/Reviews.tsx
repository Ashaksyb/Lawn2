import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { supabase } from '../lib/supabase'
import { demoReviews } from '../lib/demoData'
import type { Review } from '../lib/types'

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < n ? 'text-gold' : 'text-forest/20'}>
          <Icon name="star" size={18} style={{ fill: i < n ? 'currentColor' : 'none' }} />
        </span>
      ))}
    </span>
  )
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [pending, setPending] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (supabase) {
        const { data } = await supabase
          .from('reviews')
          .select('*')
          .order('created_at', { ascending: false })
        const all = (data as Review[]) ?? []
        setReviews(all.filter((r) => r.status === 'published'))
        setPending(all.filter((r) => r.status === 'pending').length)
      } else {
        setReviews(demoReviews.filter((r) => r.status === 'published'))
        setPending(demoReviews.filter((r) => r.status === 'pending').length)
      }
      setLoading(false)
    }
    void load()
  }, [])

  return (
    <div className="container-x py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">Reviews</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-forest sm:text-6xl text-balance">
          What Metro Detroit is saying.
        </h1>
        <p className="mt-5 text-lg text-forest/70 leading-relaxed">
          Established in 2026, we're just getting started — and we let our work
          speak first. Here's what neighbors around Metro Detroit have to say, with
          more to come.
        </p>
      </header>

      {loading ? (
        <p className="mt-12 text-forest/50">Loading reviews…</p>
      ) : reviews.length === 0 ? (
        <div className="mt-12 card p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
            <Icon name="quote" size={26} />
          </div>
          <h2 className="mt-5 font-display text-2xl text-forest">
            Our first reviews are on the way
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-forest/70">
            {pending > 0
              ? `We currently have ${pending} client review pending publication. Check back soon — or be among the first to experience the Castle Lawns difference.`
              : 'No published reviews yet. Be among the first to experience the Castle Lawns difference.'}
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/book" className="btn-primary px-8 py-3.5">Book your first service</Link>
            <Link to="/contact" className="btn-outline px-8 py-3.5">Get in touch</Link>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <figure key={r.id} className="card flex flex-col p-8">
              <span className="text-gold-dark"><Icon name="quote" size={30} /></span>
              <blockquote className="mt-3 flex-1 text-xl leading-relaxed text-forest/85">
                {r.body}
              </blockquote>
              <div className="mt-6 flex items-center justify-between">
                <figcaption>
                  <span className="block font-display text-lg text-forest">{r.author}</span>
                  {r.location && (
                    <span className="text-sm text-forest/55">{r.location} · Metro Detroit</span>
                  )}
                </figcaption>
                <Stars n={r.rating} />
              </div>
            </figure>
          ))}
        </div>
      )}
    </div>
  )
}
