import Link from 'next/link'

export default function Nav() {
  return (
    <header className="nav">
      <Link href="/">Home</Link>
      <Link href="/blog">Blog</Link>
      <Link href="/actions">Actions</Link>
      <Link href="/pages-router">Pages Router</Link>
    </header>
  )
}
