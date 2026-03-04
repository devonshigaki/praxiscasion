"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { PostEditor } from "@/components/admin/post-editor";
import type { StrapiPost } from "@/lib/strapi";

interface PostFormData {
  title: string;
  slug: string;
  excerpt: string;
  content: unknown[];
  status: "draft" | "published";
  featured: boolean;
  metaTitle: string;
  metaDescription: string;
  authorId: string;
  categoryIds: string[];
  tags: string[];
}

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default function EditPostPage({ params }: EditPostPageProps) {
  const router = useRouter();
  const [postId, setPostId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<PostFormData>({
    title: "",
    slug: "",
    excerpt: "",
    content: [],
    status: "draft",
    featured: false,
    metaTitle: "",
    metaDescription: "",
    authorId: "",
    categoryIds: [],
    tags: [],
  });

  useEffect(() => {
    params.then(({ id }) => {
      setPostId(id);
      fetchPost(id);
    });
  }, [params]);

  async function fetchPost(id: string) {
    try {
      const response = await fetch(`/api/admin/posts/${id}`);
      if (!response.ok) throw new Error("Failed to fetch post");
      const data = await response.json();
      const post: StrapiPost = data.post;

      setFormData({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt || "",
        content: (post.content as unknown[]) || [],
        status: post.status,
        featured: post.featured || false,
        metaTitle: post.metaTitle || "",
        metaDescription: post.metaDescription || "",
        authorId: post.author?.documentId || "",
        categoryIds: post.categories?.map((c) => c.documentId) || [],
        tags: post.tags || [],
      });
    } catch (error) {
      console.error("Error fetching post:", error);
      alert("Failed to load post");
      router.push("/admin/posts");
    } finally {
      setLoading(false);
    }
  }

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function handleTitleChange(title: string) {
    setFormData((prev) => ({
      ...prev,
      title,
      metaTitle: prev.metaTitle || title,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await fetch(`/api/admin/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to update post");
      }

      router.push("/admin/posts");
      router.refresh();
    } catch (error) {
      console.error("Error updating post:", error);
      alert(error instanceof Error ? error.message : "Failed to update post");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const response = await fetch(`/api/admin/posts/${postId}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete post");

      router.push("/admin/posts");
      router.refresh();
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Failed to delete post");
    }
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/posts"
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-medium tracking-tight">Edit Post</h1>
            </div>
          </div>
        </div>
        <div className="text-center py-16 text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/posts"
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-medium tracking-tight">Edit Post</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Update your article
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-2 px-4 py-2 border border-destructive text-destructive text-sm font-medium rounded hover:bg-destructive/10 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving || !formData.title}
            className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background text-sm font-medium rounded hover:bg-foreground/90 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Form */}
      <form className="space-y-8" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <div>
              <label
                htmlFor="title"
                className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2"
              >
                Title *
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter post title"
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded text-lg placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            {/* Slug */}
            <div>
              <label
                htmlFor="slug"
                className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2"
              >
                Slug
              </label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">/posts/</span>
                <input
                  type="text"
                  id="slug"
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, slug: e.target.value }))
                  }
                  placeholder="post-url-slug"
                  className="flex-1 px-4 py-2 bg-secondary/50 border border-border rounded text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
            </div>

            {/* Excerpt */}
            <div>
              <label
                htmlFor="excerpt"
                className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2"
              >
                Excerpt
              </label>
              <textarea
                id="excerpt"
                value={formData.excerpt}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, excerpt: e.target.value }))
                }
                placeholder="Brief summary of the post"
                rows={3}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent resize-none"
              />
            </div>

            {/* Content Editor */}
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                Content
              </label>
              <PostEditor
                content={formData.content}
                onChange={(content) =>
                  setFormData((prev) => ({ ...prev, content }))
                }
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <div className="p-6 bg-card border border-border rounded-lg">
              <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
                Status
              </h3>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    status: e.target.value as "draft" | "published",
                  }))
                }
                className="w-full px-4 py-2 bg-secondary/50 border border-border rounded text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>

              <div className="mt-4 pt-4 border-t border-border">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        featured: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 rounded border-border bg-secondary/50 text-accent focus:ring-accent"
                  />
                  <span className="text-sm">Feature this post</span>
                </label>
              </div>
            </div>

            {/* SEO */}
            <div className="p-6 bg-card border border-border rounded-lg space-y-4">
              <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                SEO
              </h3>
              <div>
                <label
                  htmlFor="metaTitle"
                  className="block text-xs text-muted-foreground mb-1"
                >
                  Meta Title
                </label>
                <input
                  type="text"
                  id="metaTitle"
                  value={formData.metaTitle}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      metaTitle: e.target.value,
                    }))
                  }
                  placeholder="SEO title"
                  className="w-full px-3 py-2 bg-secondary/50 border border-border rounded text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <div>
                <label
                  htmlFor="metaDescription"
                  className="block text-xs text-muted-foreground mb-1"
                >
                  Meta Description
                </label>
                <textarea
                  id="metaDescription"
                  value={formData.metaDescription}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      metaDescription: e.target.value,
                    }))
                  }
                  placeholder="SEO description"
                  rows={3}
                  className="w-full px-3 py-2 bg-secondary/50 border border-border rounded text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent resize-none"
                />
              </div>
            </div>

            {/* Tags */}
            <div className="p-6 bg-card border border-border rounded-lg">
              <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
                Tags
              </h3>
              <input
                type="text"
                placeholder="Add tags (comma separated)"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const value = e.currentTarget.value.trim();
                    if (value) {
                      setFormData((prev) => ({
                        ...prev,
                        tags: [...prev.tags, value],
                      }));
                      e.currentTarget.value = "";
                    }
                  }
                }}
                className="w-full px-3 py-2 bg-secondary/50 border border-border rounded text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-secondary text-xs rounded"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            tags: prev.tags.filter((_, i) => i !== index),
                          }))
                        }
                        className="text-muted-foreground hover:text-foreground"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
