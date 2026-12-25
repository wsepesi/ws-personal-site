import path from 'node:path'
import sharp from 'sharp'
import { getAllPosts, getPostBySlug } from '@/lib/posts'

// Social preview: the post's cover cropped to 1200x630, rendered once at build time
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts()
    .filter((post) => post.cover)
    .map(({ slug }) => ({ slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { cover } = getPostBySlug((await params).slug)
  const image = await sharp(path.join(process.cwd(), 'public/covers', cover!))
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 80 })
    .toBuffer()

  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } })
}
