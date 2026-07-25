import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center py-32 text-center">
      <p className="font-display text-7xl text-gold">404</p>
      <h1 className="mt-4 font-display text-4xl text-forest">This lawn hasn't been planted yet</h1>
      <p className="mt-3 max-w-md text-forest/70">
        The page you're looking for doesn't exist. Let's get you back to solid ground.
      </p>
      <Link to="/" className="btn-primary mt-8 px-10 py-4">Return home</Link>
    </div>
  )
}
