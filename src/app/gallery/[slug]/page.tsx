import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import GalleryCaseClient from './GalleryCaseClient';

export const dynamic = 'force-dynamic';

interface GalleryCasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: GalleryCasePageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const galleryCase = await db.galleryCase.findUnique({ where: { slug } });
  
  if (!galleryCase) return { title: 'کیس یافت نشد' };

  return {
    title: `${galleryCase.title} | گالری ارتودنسی دکتر رحیمی`,
    description: galleryCase.description || galleryCase.title,
    keywords: galleryCase.treatmentType || '',
    openGraph: {
      title: galleryCase.title,
      description: galleryCase.description || galleryCase.title,
      type: 'website',
      images: galleryCase.thumbnail ? [{ url: galleryCase.thumbnail, alt: galleryCase.altImages || galleryCase.title }] : [],
      locale: 'fa_IR',
    },
  };
}

export default async function GalleryCasePage({ params }: GalleryCasePageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const galleryCase = await db.galleryCase.findUnique({ where: { slug } });
  
  if (!galleryCase || !galleryCase.published) notFound();

  const images: string[] = JSON.parse(galleryCase.images || '[]');

  return (
    <>
      <GalleryCaseClient galleryCase={galleryCase} images={images} />
      {/* Schema Markup for MedicalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "name": galleryCase.title,
            "description": galleryCase.description || galleryCase.title,
            "medicalSpecialty": galleryCase.treatmentType || "ارتودنسی",
            "image": images[0] || "",
            "url": `https://drrahimi.ir/gallery/${galleryCase.slug}`,
          }),
        }}
      />
    </>
  );
}
