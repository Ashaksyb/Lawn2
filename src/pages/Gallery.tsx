import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import GalleryGrid from '../components/Gallery'
import Icon from '../components/Icon'

export default function GalleryPage() {
  return (
    <div className="container-x py-16">
      <Reveal as="header" className="max-w-2xl">
        <p className="eyebrow">Our work</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-forest sm:text-6xl text-balance">
          A closer look at the details.
        </h1>
        <p className="mt-5 text-lg text-forest/70 leading-relaxed">
          Real Metro Detroit properties, cared for by Castle Lawns. From golden
          Hakone grass and layered shade beds to crisply kept groundcover — the
          difference is in the meticulous details.
        </p>
      </Reveal>

      <div className="mt-12">
        <GalleryGrid />
      </div>

      <Reveal className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-forest/10 pt-10 sm:flex-row sm:items-center">
        <p className="max-w-md text-forest/70">
          Want your property to look like this? Book a plan or ask Jacob for a
          tailored recommendation.
        </p>
        <div className="flex gap-3">
          <Link to="/book" className="btn-primary px-7 py-3.5">Book now</Link>
          <Link to="/contact" className="link-arrow px-2 py-3.5">
            Get in touch <Icon name="arrow-right" size={18} />
          </Link>
        </div>
      </Reveal>
    </div>
  )
}
