import { getPosts, getAuthors, getCategories } from "@/lib/strapi";
import Link from "next/link";
import {
  FileText,
  Users,
  FolderOpen,
  TrendingUp,
  Plus,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | Praxis Casion",
  description: "Admin dashboard for managing content.",
};

export default async function AdminDashboardPage() {
  const [posts, authors, categories] = await Promise.all([
    getPosts(),
    getAuthors(),
    getCategories(),
  ]);

  const publishedPosts = posts.filter((p) => p.status === "published");
  const draftPosts = posts.filter((p) => p.status === "draft");
  const featuredPosts = posts.filter((p) => p.featured);

  const stats = [
    {
      label: "Total Posts",
      value: posts.length,
      icon: FileText,
      color: "text-accent",
    },
    {
      label: "Published",
      value: publishedPosts.length,
      icon: TrendingUp,
      color: "text-green-500",
    },
    {
      label: "Drafts",
      value: draftPosts.length,
      icon: FileText,
      color: "text-yellow-500",
    },
    {
      label: "Featured",
      value: featuredPosts.length,
      icon: TrendingUp,
      color: "text-purple-500",
    },
    {
      label: "Authors",
      value: authors.length,
      icon: Users,
      color: "text-blue-500",
    },
    {
      label: "Categories",
      value: categories.length,
      icon: FolderOpen,
      color: "text-orange-500",
    },
  ];

  const recentPosts = posts.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Overview of your content
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background text-sm font-medium rounded hover:bg-foreground/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Post
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-6 bg-card border border-border rounded-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-3xl font-medium mt-2">{stat.value}</p>
              </div>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-sm font-medium uppercase tracking-widest">
            Recent Posts
          </h2>
          <Link
            href="/admin/posts"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            View All
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentPosts.length > 0 ? (
            recentPosts.map((post) => (
              <div
                key={post.documentId}
                className="p-6 flex items-center justify-between hover:bg-secondary/20 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate">{post.title}</h3>
                  <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                    <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                    {post.author && <span>by {post.author.name}</span>}
                    <StatusBadge status={post.status} />
                    {post.featured && (
                      <span className="px-2 py-0.5 bg-purple-500/10 text-purple-500 rounded text-[10px] uppercase tracking-wider">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
                <Link
                  href={`/admin/posts/${post.documentId}`}
                  className="ml-4 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Edit
                </Link>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-muted-foreground">
              No posts yet.
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          href="/admin/posts/new"
          className="p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition-colors group"
        >
          <Plus className="w-5 h-5 text-accent mb-3" />
          <h3 className="font-medium group-hover:text-accent transition-colors">
            Create New Post
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Write and publish a new article
          </p>
        </Link>
        <Link
          href="/admin/posts"
          className="p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition-colors group"
        >
          <FileText className="w-5 h-5 text-accent mb-3" />
          <h3 className="font-medium group-hover:text-accent transition-colors">
            Manage Posts
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Edit, publish, or delete existing posts
          </p>
        </Link>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    published: "bg-green-500/10 text-green-500",
    draft: "bg-yellow-500/10 text-yellow-500",
  };

  return (
    <span
      className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${
        styles[status as keyof typeof styles] || "bg-muted text-muted-foreground"
      }`}
    >
      {status}
    </span>
  );
}
