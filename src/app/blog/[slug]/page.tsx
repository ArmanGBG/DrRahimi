import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const post = await db.blogPost.findUnique({ where: { slug } });
  
  if (!post) return { title: 'مقاله یافت نشد' };

  return {
    title: `${post.title} | کلینیک ارتودنسی دکتر رحیمی`,
    description: post.description || post.title,
    keywords: post.keywords || '',
    openGraph: {
      title: post.title,
      description: post.description || post.title,
      type: 'article',
      publishedTime: post.createdAt.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      images: post.coverImage ? [{ url: post.coverImage, alt: post.altCover || post.title }] : [],
      locale: 'fa_IR',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description || post.title,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const post = await db.blogPost.findUnique({ where: { slug } });
  
  if (!post || !post.published) notFound();

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('### ')) {
        return <h3 key={i} className="text-xl font-bold text-brand-accent mt-6 mb-3">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={i} className="text-2xl font-bold text-white mt-8 mb-4">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="text-gray-200 mr-4 mb-1">{line.replace('- ', '')}</li>;
      }
      if (line.trim() === '') {
        return <br key={i} />;
      }
      return <p key={i} className="text-lg text-gray-200 mb-2">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-brand-dark py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <a href="/#blog" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-8 text-lg">
            ← بازگشت به مطالب
          </a>

          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.altCover || post.title}
              className="w-full h-64 md:h-96 object-cover rounded-xl mb-8 shadow-2xl"
            />
          )}

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 text-center">
            {post.title}
          </h1>

          {post.description && (
            <p className="text-gray-400 text-center text-lg mb-8 max-w-2xl mx-auto">
              {post.description}
            </p>
          )}

          <div className="text-gray-200 space-y-2 text-justify leading-loose">
            {renderContent(post.content)}
          </div>

          {post.keywords && (
            <div className="mt-8 pt-6 border-t border-brand-primary/30">
              <p className="text-gray-400 text-sm">
                کلمات کلیدی: {post.keywords}
              </p>
            </div>
          )}

          {/* Schema Markup for Article */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": post.title,
                "description": post.description || post.title,
                "image": post.coverImage || "",
                "datePublished": post.createdAt.toISOString(),
                "dateModified": post.updatedAt.toISOString(),
                "author": {
                  "@type": "Physician",
                  "name": "دکتر هانیه رحیمی",
                  "medicalSpecialty": "ارتودنسی",
                },
                "publisher": {
                  "@type": "Organization",
                  "name": "کلینیک ارتودنسی دکتر رحیمی",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "/logo.png"
                  }
                },
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": `https://drrahimi.ir/blog/${post.slug}`
                }
              }),
            }}
          />
        </div>
      </div>
    </div>
  );
}
