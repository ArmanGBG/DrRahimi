import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/cases - Get all published gallery cases
export async function GET() {
  try {
    const cases = await db.galleryCase.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(cases);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت کیس‌ها' }, { status: 500 });
  }
}

// POST /api/cases - Create a new gallery case
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { title, slug, description, keywords, treatmentType, treatmentDuration, altImages, thumbnail, images, published } = data;

    if (!title || !slug || !images) {
      return NextResponse.json({ error: 'عنوان، slug و تصاویر الزامی است' }, { status: 400 });
    }

    const galleryCase = await db.galleryCase.create({
      data: {
        title,
        slug,
        description: description || '',
        keywords: keywords || '',
        treatmentType: treatmentType || '',
        treatmentDuration: treatmentDuration || '',
        altImages: altImages || '',
        thumbnail: thumbnail || null,
        images: typeof images === 'string' ? images : JSON.stringify(images),
        published: published ?? true,
      },
    });

    return NextResponse.json(galleryCase, { status: 201 });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'این slug قبلاً استفاده شده است' }, { status: 409 });
    }
    return NextResponse.json({ error: 'خطا در ایجاد کیس' }, { status: 500 });
  }
}
