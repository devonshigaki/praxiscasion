import { sanityClient, queries, getSanityImageUrl } from '@/lib/sanity'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'News & Insights | Praxis Casion',
  description: 'Latest updates, insights, and news from Praxis Casion Defense Technologies.',
}

export default async function PostsPage() {
  const posts = await sanityClient.fetch(queries.allPosts)
  const featuredPosts = await sanityClient.fetch(queries.featuredPosts)

  return (
    <main className="min-h-screen bg-background pt-20">
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              News & Insights
            </h1>
            <p className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
              Updates from the front lines.
            </p>
          </div>

          {/* Featured Posts */}
          {featuredPosts?.length > 0 && (
            <div className="mb-16">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
                Featured
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredPosts.map((post: any) => (
                  <FeaturedPostCard key={post._id} post={post} />
                ))}
              </div>
            </div>
          )}

          {/* All Posts */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
              All Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts?.map((post: any) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          </div>

          {posts?.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No posts yet. Check back soon.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

function FeaturedPostCard({ post }: { post: any }) {
  const imageUrl = post.coverImage ? getSanityImageUrl(post.coverImage.asset._ref) : null

  return (
    <article className="group">
      <Link href={`/posts/${post.slug.current}`} className="block">
        {imageUrl && (
          <div className="relative aspect-[16/9] mb-4 overflow-hidden rounded-lg">
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
          {post.categories?.[0] && (
            <span className="px-2 py-1 bg-secondary rounded">{post.categories[0].title}</span>
          )}
        </div>
        <h3 className="text-xl font-medium mb-2 group-hover:text-muted-foreground transition-colors">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-muted-foreground text-sm line-clamp-2">{post.excerpt}</p>
        )}
      </Link>
    </article>
  )
}

function PostCard({ post }: { post: any }) {
  const imageUrl = post.coverImage ? getSanityImageUrl(post.coverImage.asset._ref) : null

  return (
    <article className="group">
      <Link href={`/posts/${post.slug.current}`} className="block">
        {imageUrl && (
          <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-lg">
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
        </div>
        <h3 className="text-lg font-medium mb-2 group-hover:text-muted-foreground transition-colors line-clamp-2">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="text-muted-foreground text-sm line-clamp-3">{post.excerpt}</p>
        )}
      </Link>
    </article>
  )
}
