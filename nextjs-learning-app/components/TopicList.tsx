import Link from 'next/link'
import type { Topic } from '@/lib/topics'

export default function TopicList({ topics }: { topics: Topic[] }) {
  return (
    <ul className="grid">
      {topics.map((t) => (
        <li key={t.href}>
          <Link href={t.href}>
            <strong>{t.title}</strong>
            <span>{t.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
