import config from '@payload-config'
import { getPayload } from 'payload'

import { PostCard } from '@/components/PostCard'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Blog' }

export default async function BlogPage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: { _status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 50,
    depth: 1,
  })

  return (
    <div className="blog-page">
      <header className="blog-hero-container">
        <h1 className="blog-title">Developer Blog</h1>
      </header>

      <main className="blog-listing">
        {docs.length === 0 ? (
          <div className="blog-empty">
            <span aria-hidden="true">✦</span>
            <h2>Nothing here yet!</h2>
            <p>Check back soon for updates on the Wonderous Storybook.</p>
          </div>
        ) : (
          <div className="post-grid">
            {docs.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
