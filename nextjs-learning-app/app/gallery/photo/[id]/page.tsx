import Link from 'next/link'
import PhotoView from '../../PhotoView'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <>
      <p>Full page view. <Link href="/gallery">Back to gallery</Link></p>
      <PhotoView id={id} />
    </>
  )
}
