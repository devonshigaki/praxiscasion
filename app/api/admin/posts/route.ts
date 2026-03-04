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

// Validation schema for creating a post
const createPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  excerpt: z.string().optional(),
  content: z.array(z.any()).default([]),
  status: z.enum(["draft", "published"]).default("draft"),
  featured: z.boolean().default(false),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  authorId: z.string().optional(),
  categoryIds: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});

// GET /api/admin/posts - List all posts
export async function GET() {
  try {
    const isAuthenticated = await checkAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const response = await strapiClient.get("/posts", {
      params: {
        sort: "publishedAt:desc",
        populate: {
          author: true,
          categories: true,
          coverImage: true,
        },
        pagination: {
          pageSize: 100,
        },
      },
    });

    return NextResponse.json({ posts: response.data.data });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}

// POST /api/admin/posts - Create a new post
export async function POST(request: NextRequest) {
  try {
    const isAuthenticated = await checkAuth();
    if (!isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = createPostSchema.parse(body);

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
      publishedAt:
        validatedData.status === "published" ? new Date().toISOString() : null,
      ...(validatedData.authorId && {
        author: { connect: [{ documentId: validatedData.authorId }] },
      }),
      ...(validatedData.categoryIds.length > 0 && {
        categories: {
          connect: validatedData.categoryIds.map((id) => ({ documentId: id })),
        },
      }),
    };

    const response = await strapiClient.post("/posts", {
      data: postData,
    });

    return NextResponse.json(
      { post: response.data.data, message: "Post created successfully" },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating post:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}
