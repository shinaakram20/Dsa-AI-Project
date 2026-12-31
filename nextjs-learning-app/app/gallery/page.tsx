import Link from 'next/link'
import { photos } from '@/lib/data'

export default function Gallery() {
  return (
    <>
      <h1>Intercepting routes</h1>
      <p>Click a photo for a modal. Refresh while it is open to see the full page.</p>
      <ul className="grid">
        {photos.map((p) => (
          <li key={p.id}>
            <Link href={`/gallery/photo/${p.id}`}>
              <div className="swatch" style={{ background: p.color }} />
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
