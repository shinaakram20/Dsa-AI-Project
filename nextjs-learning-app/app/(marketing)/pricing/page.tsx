import Image from 'next/image'
import banner from '@/public/banner.png'

export const metadata = { title: 'Pricing' }

export default function Page() {
  return (
    <>
      <h1>Route groups & next/image</h1>
      <p>This file is in <code>app/(marketing)/pricing</code>, but the URL is just <code>/pricing</code>.</p>
      <Image src={banner} alt="Blue gradient banner" placeholder="blur" sizes="(max-width: 820px) 100vw, 790px" style={{ width: '100%', height: 'auto' }} />
    </>
  )
}
