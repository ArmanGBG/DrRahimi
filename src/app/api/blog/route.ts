import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/blog - Get all blog posts (published by default, all for admin)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const all = searchParams.get('all');
    const posts = await db.blogPost.findMany({
      where: all === 'true' ? {} : { published: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت مقالات' }, { status: 500 });
  }
}

// POST /api/blog - Create a new blog post (admin)
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { title, slug, description, keywords, content, coverImage, altCover, published } = data;

    if (!title || !slug || !content) {
      return NextResponse.json({ error: 'عنوان، slug و محتوا الزامی است' }, { status: 400 });
    }

    const post = await db.blogPost.create({
      data: {
        title,
        slug,
        description: description || '',
        keywords: keywords || '',
        content,
        coverImage: coverImage || null,
        altCover: altCover || null,
        published: published ?? true,
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'این slug قبلاً استفاده شده است' }, { status: 409 });
    }
    return NextResponse.json({ error: 'خطا در ایجاد مقاله' }, { status: 500 });
  }
}
