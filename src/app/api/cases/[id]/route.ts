import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const galleryCase = await db.galleryCase.findUnique({ where: { id } });
    if (!galleryCase) {
      return NextResponse.json({ error: 'کیس یافت نشد' }, { status: 404 });
    }
    return NextResponse.json(galleryCase);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در دریافت کیس' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await request.json();
    if (data.images && typeof data.images !== 'string') {
      data.images = JSON.stringify(data.images);
    }
    const galleryCase = await db.galleryCase.update({
      where: { id },
      data,
    });
    return NextResponse.json(galleryCase);
  } catch (error) {
    return NextResponse.json({ error: 'خطا در بروزرسانی کیس' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.galleryCase.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'خطا در حذف کیس' }, { status: 500 });
  }
}
