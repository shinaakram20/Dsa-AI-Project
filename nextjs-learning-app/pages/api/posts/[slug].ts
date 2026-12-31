import type { NextApiRequest, NextApiResponse } from 'next'
import { getPost } from '@/lib/data'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const post = getPost(String(req.query.slug))
  if (!post) return res.status(404).json({ error: 'Not found' })
  res.status(200).json(post)
}
