import { notFound } from 'next/navigation'
import { photos } from '@/lib/data'

export default function PhotoView({ id }: { id: string }) {
  const photo = photos.find((p) => p.id === id)
  if (!photo) notFound()
  return (
    <>
      <h2>{photo.title}</h2>
      <div className="swatch" style={{ background: photo.color }} />
    </>
  )
}
