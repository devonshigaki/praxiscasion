import { getPostBySlug, getStrapiImageUrl, StrapiPost } from '@/lib/strapi'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer'

interface PostPageProps {
  params: Promise<{ slug: string; locale: string }>
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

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
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const imageUrl = getStrapiImageUrl(post.coverImage)
  const authorImageUrl = getStrapiImageUrl(post.author?.image)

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
              {post.categories?.map((cat) => (
                <span key={cat.slug} className="px-2 py-1 bg-secondary rounded">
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

          {/* Content - Using Strapi Blocks Renderer */}
          {post.content && (
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <BlocksRenderer 
                content={post.content as BlocksContent}
                blocks={{
                  paragraph: ({ children }) => (
                    <p className="leading-relaxed text-foreground/90 mb-4">{children}</p>
                  ),
                  heading: ({ children, level }) => {
                    const classes = {
                      1: 'text-3xl font-bold mt-8 mb-4',
                      2: 'text-2xl font-bold mt-8 mb-4',
                      3: 'text-xl font-bold mt-6 mb-3',
                      4: 'text-lg font-bold mt-6 mb-3',
                      5: 'text-base font-bold mt-4 mb-2',
                      6: 'text-sm font-bold mt-4 mb-2',
                    }
                    const className = classes[level as keyof typeof classes]
                    switch (level) {
                      case 1:
                        return <h1 className={className}>{children}</h1>
                      case 2:
                        return <h2 className={className}>{children}</h2>
                      case 3:
                        return <h3 className={className}>{children}</h3>
                      case 4:
                        return <h4 className={className}>{children}</h4>
                      case 5:
                        return <h5 className={className}>{children}</h5>
                      case 6:
                        return <h6 className={className}>{children}</h6>
                      default:
                        return <h2 className={className}>{children}</h2>
                    }
                  },
                  list: ({ children, format }) => (
                    <ul className={format === 'ordered' ? 'list-decimal pl-6 mb-4' : 'list-disc pl-6 mb-4'}>
                      {children}
                    </ul>
                  ),
                  'list-item': ({ children }) => <li className="mb-1">{children}</li>,
                  link: ({ children, url }) => (
                    <a href={url} className="text-primary hover:underline">
                      {children}
                    </a>
                  ),
                  image: ({ image }) => {
                    const imgUrl = getStrapiImageUrl(image as unknown as StrapiPost['coverImage'])
                    return imgUrl ? (
                      <div className="my-6">
                        <Image
                          src={imgUrl}
                          alt={(image as unknown as { alternativeText?: string })?.alternativeText || ''}
                          width={800}
                          height={450}
                          className="rounded-lg object-cover"
                        />
                      </div>
                    ) : null
                  },
                  quote: ({ children }) => (
                    <blockquote className="border-l-4 border-primary pl-4 italic my-6">
                      {children}
                    </blockquote>
                  ),
                  code: ({ children }) => (
                    <pre className="bg-secondary p-4 rounded-lg overflow-x-auto my-4">
                      <code className="text-sm font-mono">{children}</code>
                    </pre>
                  ),
                }}
              />
            </div>
          )}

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
          {post.tags && post.tags.length > 0 && (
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
