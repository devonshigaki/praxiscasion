import axios from 'axios';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

// Create axios instance for Strapi API
const strapiClient = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    ...(STRAPI_API_TOKEN && { Authorization: `Bearer ${STRAPI_API_TOKEN}` }),
  },
});

// Types for Strapi responses
export interface StrapiImage {
  id: number;
  documentId: string;
  url: string;
  alternativeText?: string;
  formats?: {
    thumbnail?: { url: string };
    small?: { url: string };
    medium?: { url: string };
    large?: { url: string };
  };
}

export interface StrapiAuthor {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  bio?: string;
  image?: StrapiImage;
}

export interface StrapiCategory {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description?: string;
}

export interface StrapiPost {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: unknown[]; // Strapi blocks format
  coverImage?: StrapiImage;
  publishedAt: string;
  status: 'published' | 'draft';
  featured?: boolean;
  author?: StrapiAuthor;
  categories?: StrapiCategory[];
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
}

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Helper to get full image URL
export const getStrapiImageUrl = (image?: StrapiImage): string | null => {
  if (!image?.url) return null;
  return image.url.startsWith('http') ? image.url : `${STRAPI_URL}${image.url}`;
};

// Fetch all published posts
export async function getPosts(): Promise<StrapiPost[]> {
  try {
    const response = await strapiClient.get<StrapiResponse<StrapiPost[]>>('/posts', {
      params: {
        'filters[status][$eq]': 'published',
        sort: 'publishedAt:desc',
        populate: {
          author: true,
          categories: true,
          coverImage: true,
        },
      },
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

// Fetch featured posts
export async function getFeaturedPosts(): Promise<StrapiPost[]> {
  try {
    const response = await strapiClient.get<StrapiResponse<StrapiPost[]>>('/posts', {
      params: {
        'filters[status][$eq]': 'published',
        'filters[featured][$eq]': true,
        sort: 'publishedAt:desc',
        pagination: { limit: 5 },
        populate: {
          coverImage: true,
        },
      },
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching featured posts:', error);
    return [];
  }
}

// Fetch a single post by slug
export async function getPostBySlug(slug: string): Promise<StrapiPost | null> {
  try {
    const response = await strapiClient.get<StrapiResponse<StrapiPost[]>>('/posts', {
      params: {
        'filters[slug][$eq]': slug,
        'filters[status][$eq]': 'published',
        populate: {
          author: {
            populate: ['image'],
          },
          categories: true,
          coverImage: true,
        },
      },
    });
    
    const posts = response.data.data;
    return posts && posts.length > 0 ? posts[0] : null;
  } catch (error) {
    console.error('Error fetching post by slug:', error);
    return null;
  }
}

// Fetch all authors
export async function getAuthors(): Promise<StrapiAuthor[]> {
  try {
    const response = await strapiClient.get<StrapiResponse<StrapiAuthor[]>>('/authors', {
      params: {
        sort: 'name:asc',
        populate: {
          image: true,
        },
      },
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching authors:', error);
    return [];
  }
}

// Fetch all categories
export async function getCategories(): Promise<StrapiCategory[]> {
  try {
    const response = await strapiClient.get<StrapiResponse<StrapiCategory[]>>('/categories', {
      params: {
        sort: 'title:asc',
      },
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default strapiClient;
