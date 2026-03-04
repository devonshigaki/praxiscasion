import { sanityClient, queries, getSanityImageUrl } from '@/lib/sanity'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface PostPageProps {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug } = await params
  const post = await sanityClient.fetch(queries.postBySlug, { slug })

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.metaTitle || `${post.title} | Praxis Casion`,
    description: post.metaDescription || post.excerpt,
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await sanityClient.fetch(queries.postBySlug, { slug })

  if (!post) {
    notFound()
  }

  const imageUrl = post.coverImage ? getSanityImageUrl(post.coverImage.asset._ref) : null
  const authorImageUrl = post.author?.image ? getSanityImageUrl(post.author.image.asset._ref) : null

  return (
    <main className="min-h-screen bg-background pt-20">
      <article className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/posts"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
          >
            ← Back to news
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
              {post.categories?.map((cat: any) => (
                <span key={cat.slug.current} className="px-2 py-1 bg-secondary rounded">
                  {cat.title}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-6">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-xl text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
            )}
          </header>

          {/* Cover Image */}
          {imageUrl && (
            <div className="relative aspect-[16/9] mb-12 rounded-lg overflow-hidden">
              <Image
                src={imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            {post.content && (
              <div className="space-y-4">
                {post.content.map((block: any, index: number) => {
                  if (block._type === 'block') {
                    return (
                      <p key={index} className="leading-relaxed text-foreground/90">
                        {block.children?.map((child: any) => child.text).join('')}
                      </p>
                    )
                  }
                  return null
                })}
              </div>
            )}
          </div>

          {/* Author */}
          {post.author && (
            <div className="mt-16 pt-8 border-t border-border">
              <div className="flex items-center gap-4">
                {authorImageUrl && (
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={authorImageUrl}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-medium">{post.author.name}</p>
                  {post.author.bio && (
                    <p className="text-sm text-muted-foreground">{post.author.bio}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Tags */}
          {post.tags?.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </main>
  )
}
