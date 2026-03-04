import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import strapiClient from "@/lib/strapi";

// Authentication check
async function checkAuth() {
  const cookieStore = await cookies();
  const session = cookieStore.get("site_session");
  return session?.value === "authenticated";
}

// Validation schema for updating a post
const updatePostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  excerpt: z.string().optional(),
  content: z.array(z.any()).default([]),
  status: z.enum(["draft", "published"]),
  featured: z.boolean().default(false),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  authorId: z.string().optional(),
  categoryIds: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

// GET /api/admin/posts/[id] - Get a single post
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const isAuthenticated = await checkAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const response = await strapiClient.get(`/posts/${id}`, {
      params: {
        populate: {
          author: {
            populate: ["image"],
          },
          categories: true,
          coverImage: true,
        },
      },
    });

    return NextResponse.json({ post: response.data.data });
  } catch (error) {
    console.error("Error fetching post:", error);
    return NextResponse.json(
      { error: "Failed to fetch post" },
      { status: 500 }
    );
  }
}

// PUT /api/admin/posts/[id] - Update a post
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const isAuthenticated = await checkAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const validatedData = updatePostSchema.parse(body);

    // Prepare the data for Strapi
    const postData = {
      title: validatedData.title,
      slug: validatedData.slug,
      excerpt: validatedData.excerpt,
      content: validatedData.content,
      status: validatedData.status,
      featured: validatedData.featured,
      metaTitle: validatedData.metaTitle,
      metaDescription: validatedData.metaDescription,
      tags: validatedData.tags,
      ...(validatedData.status === "published" && {
        publishedAt: new Date().toISOString(),
      }),
      ...(validatedData.authorId && {
        author: { connect: [{ documentId: validatedData.authorId }] },
      }),
      ...(validatedData.categoryIds.length > 0 && {
        categories: {
          connect: validatedData.categoryIds.map((id) => ({ documentId: id })),
        },
      }),
    };

    const response = await strapiClient.put(`/posts/${id}`, {
      data: postData,
    });

    return NextResponse.json({
      post: response.data.data,
      message: "Post updated successfully",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error updating post:", error);
    return NextResponse.json(
      { error: "Failed to update post" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/posts/[id] - Delete a post
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const isAuthenticated = await checkAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    await strapiClient.delete(`/posts/${id}`);

    return NextResponse.json(
      { message: "Post deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting post:", error);
    return NextResponse.json(
      { error: "Failed to delete post" },
      { status: 500 }
    );
  }
}
