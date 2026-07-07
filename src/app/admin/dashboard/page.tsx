'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  keywords: string | null;
  content: string;
  coverImage: string | null;
  altCover: string | null;
  published: boolean;
  createdAt: string;
}

interface GalleryCase {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  treatmentType: string | null;
  treatmentDuration: string | null;
  altImages: string | null;
  thumbnail: string | null;
  images: string;
  published: boolean;
}

type Tab = 'blog' | 'cases';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('blog');
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [cases, setCases] = useState<GalleryCase[]>([]);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [showCaseForm, setShowCaseForm] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingCase, setEditingCase] = useState<GalleryCase | null>(null);
  const [aiOutput, setAiOutput] = useState('');
  const [parsedData, setParsedData] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  // State for managing existing images in case edit
  const [existingImages, setExistingImages] = useState<string[]>([]);
  // State for managing thumbnail preview in case edit
  const [currentThumbnail, setCurrentThumbnail] = useState<string>('');

  const router = useRouter();

  const fetchData = async () => {
    const [postsRes, casesRes] = await Promise.all([
      fetch('/api/blog?all=true').then(r => r.json()),
      fetch('/api/cases?all=true').then(r => r.json()),
    ]);
    setPosts(postsRes);
    setCases(casesRes);
  };

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      router.push('/admin');
      return;
    }
    fetchData();
  // eslint-disable-next-line
  }, []);

  // Parse AI output (Gemini super-prompt format)
  const parseAiOutput = (raw: string) => {
    try {
      const result: any = {};
      const sections = ['title', 'description', 'slug', 'keywords', 'content', 'alt-cover', 'suggested-images'];
      
      for (const section of sections) {
        const otherSections = sections.filter(s => s !== section).join('|');
        const regex = new RegExp(`\\[${section}\\]\\s*([\\s\\S]*?)(?=\\[(${otherSections})\\]|$)`, 'i');
        const match = raw.match(regex);
        if (match) {
          result[section.replace('-', '')] = match[1].trim();
        }
      }

      setParsedData(result);
      return result;
    } catch (e) {
      console.error('Parse error:', e);
      return null;
    }
  };

  const handleFileUpload = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    return data.url;
  };

  const handleBlogSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const blogData = {
      title: formData.get('title') as string,
      slug: formData.get('slug') as string,
      description: formData.get('description') as string,
      keywords: formData.get('keywords') as string,
      content: formData.get('content') as string,
      coverImage: formData.get('coverImage') as string,
      altCover: formData.get('altCover') as string,
      published: formData.get('published') === 'on',
    };

    try {
      if (editingPost) {
        await fetch(`/api/blog/${editingPost.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(blogData),
        });
      } else {
        await fetch('/api/blog', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(blogData),
        });
      }
      setShowBlogForm(false);
      setEditingPost(null);
      setParsedData(null);
      setAiOutput('');
      fetchData();
    } catch (err) {
      alert('خطا در ذخیره مقاله');
    }
  };

  const handleCaseSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Handle multiple image files (new uploads)
    const imageFiles = formData.getAll('imageFiles') as File[];
    
    // Use the managed existingImages state instead of hidden field
    let imageUrls: string[] = [...existingImages];
    
    if (imageFiles.length > 0 && imageFiles[0].size > 0) {
      setUploading(true);
      for (const file of imageFiles) {
        const url = await handleFileUpload(file);
        imageUrls.push(url);
      }
      setUploading(false);
    }

    if (imageUrls.length === 0) {
      alert('حداقل یک تصویر برای کیس الزامی است');
      return;
    }

    // Handle thumbnail
    const thumbFile = formData.get('thumbnailFile') as File;
    let thumbnail = currentThumbnail;
    if (thumbFile && thumbFile.size > 0) {
      setUploading(true);
      thumbnail = await handleFileUpload(thumbFile);
      setUploading(false);
    }

    const caseData = {
      title: formData.get('title') as string,
      slug: formData.get('slug') as string,
      description: formData.get('description') as string,
      treatmentType: formData.get('treatmentType') as string,
      treatmentDuration: formData.get('treatmentDuration') as string,
      altImages: formData.get('altImages') as string,
      thumbnail: thumbnail || (imageUrls.length > 0 ? imageUrls[0] : null),
      images: JSON.stringify(imageUrls),
      published: formData.get('published') === 'on',
    };

    try {
      if (editingCase) {
        await fetch(`/api/cases/${editingCase.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(caseData),
        });
      } else {
        await fetch('/api/cases', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(caseData),
        });
      }
      setShowCaseForm(false);
      setEditingCase(null);
      setExistingImages([]);
      setCurrentThumbnail('');
      fetchData();
    } catch (err) {
      alert('خطا در ذخیره کیس');
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('آیا مطمئن هستید؟')) return;
    await fetch(`/api/blog/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleDeleteCase = async (id: string) => {
    if (!confirm('آیا مطمئن هستید؟')) return;
    await fetch(`/api/cases/${id}`, { method: 'DELETE' });
    fetchData();
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const url = await handleFileUpload(file);
    const input = document.getElementById('coverImage') as HTMLInputElement;
    if (input) input.value = url;
    setUploading(false);
  };

  // Remove an existing image from the list
  const removeExistingImage = (index: number) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  // Open edit case form and populate image states
  const openEditCase = (gCase: GalleryCase) => {
    setEditingCase(gCase);
    const imgs = JSON.parse(gCase.images || '[]');
    setExistingImages(imgs);
    setCurrentThumbnail(gCase.thumbnail || '');
    setShowCaseForm(true);
  };

  // Open new case form
  const openNewCase = () => {
    setEditingCase(null);
    setExistingImages([]);
    setCurrentThumbnail('');
    setShowCaseForm(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_name');
    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-brand-dark" dir="rtl">
      {/* Header */}
      <div className="bg-brand-primary border-b border-brand-accent/20 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="لوگو" className="w-10 h-10 object-contain" />
            <h1 className="text-xl font-bold text-white">پنل مدیریت</h1>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" className="text-brand-accent hover:text-white text-sm">مشاهده سایت</a>
            <button onClick={handleLogout} className="text-gray-300 hover:text-white text-sm">خروج</button>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4">
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => { setActiveTab('blog'); setShowBlogForm(false); setEditingPost(null); }}
            className={`px-6 py-2 rounded-lg font-bold transition-colors ${activeTab === 'blog' ? 'bg-brand-accent text-white' : 'bg-brand-primary/50 text-gray-300 hover:text-white'}`}
          >
            مقالات ({posts.length})
          </button>
          <button
            onClick={() => { setActiveTab('cases'); setShowCaseForm(false); setEditingCase(null); }}
            className={`px-6 py-2 rounded-lg font-bold transition-colors ${activeTab === 'cases' ? 'bg-brand-accent text-white' : 'bg-brand-primary/50 text-gray-300 hover:text-white'}`}
          >
            کیس‌ها ({cases.length})
          </button>
        </div>

        {/* Blog Section */}
        {activeTab === 'blog' && !showBlogForm && (
          <div>
            <button
              onClick={() => { setShowBlogForm(true); setEditingPost(null); setParsedData(null); setAiOutput(''); }}
              className="bg-brand-accent text-white px-6 py-2 rounded-lg font-bold hover:bg-[#FFE5B4] hover:text-brand-dark transition-colors mb-6"
            >
              + افزودن مقاله جدید
            </button>

            <div className="space-y-3">
              {posts.map(post => (
                <div key={post.id} className="bg-brand-primary/30 border border-brand-accent/10 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {post.coverImage && <img src={post.coverImage} alt="" className="w-16 h-12 object-cover rounded" />}
                    <div>
                      <h3 className="text-white font-bold">{post.title}</h3>
                      <p className="text-gray-400 text-sm">/{post.slug} {post.published ? '✅' : '⏳'}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingPost(post); setShowBlogForm(true); }}
                      className="text-brand-accent hover:text-white text-sm"
                    >
                      ویرایش
                    </button>
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blog Form with AI Parser */}
        {activeTab === 'blog' && showBlogForm && (
          <div className="bg-brand-primary/20 border border-brand-accent/20 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-6">{editingPost ? 'ویرایش مقاله' : 'افزودن مقاله جدید'}</h2>
            
            {/* AI Output Parser Section */}
            {!editingPost && (
              <div className="mb-6 p-4 bg-brand-dark/50 border border-brand-accent/10 rounded-lg">
                <h3 className="text-brand-accent font-bold mb-3">تجزیه خودکار خروجی هوش مصنوعی</h3>
                <p className="text-gray-400 text-sm mb-3">
                  خروجی Gemini (با سوپرپرامپت) رو اینجا پیست کنید، سپس &quot;تجزیه خودکار&quot; رو بزنید:
                </p>
                <textarea
                  value={aiOutput}
                  onChange={(e) => setAiOutput(e.target.value)}
                  className="w-full h-40 bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white text-sm font-mono focus:outline-none focus:border-brand-accent"
                  placeholder="[title]&#10;عنوان سئو شده...&#10;&#10;[description]&#10;توضیح متا...&#10;&#10;[slug]&#10;آدرس-صفحه...&#10;&#10;[keywords]&#10;کلمه۱, کلمه۲...&#10;&#10;[content]&#10;## عنوان بخش...&#10;&#10;[alt-cover]&#10;توضیح عکس..."
                />
                <button
                  onClick={() => parseAiOutput(aiOutput)}
                  className="mt-3 bg-brand-accent text-white px-4 py-2 rounded-lg font-bold hover:bg-[#FFE5B4] hover:text-brand-dark transition-colors"
                >
                  تجزیه خودکار
                </button>
              </div>
            )}

            <form onSubmit={handleBlogSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">عنوان سئو *</label>
                  <input
                    name="title"
                    defaultValue={editingPost?.title || parsedData?.title || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">slug (آدرس URL) *</label>
                  <input
                    name="slug"
                    defaultValue={editingPost?.slug || parsedData?.slug || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-1 text-sm">Meta Description</label>
                <textarea
                  name="description"
                  defaultValue={editingPost?.description || parsedData?.description || ''}
                  className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1 text-sm">کلمات کلیدی</label>
                <input
                  name="keywords"
                  defaultValue={editingPost?.keywords || parsedData?.keywords || ''}
                  className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1 text-sm">محتوای مقاله * (Markdown)</label>
                <textarea
                  name="content"
                  defaultValue={editingPost?.content || parsedData?.content || ''}
                  className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent font-mono text-sm"
                  rows={15}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">عکس کاور (URL)</label>
                  <input
                    id="coverImage"
                    name="coverImage"
                    defaultValue={editingPost?.coverImage || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                  />
                  <input type="file" accept="image/*" onChange={handleCoverUpload} className="mt-2 text-gray-400 text-sm" />
                </div>
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">Alt عکس کاور</label>
                  <input
                    name="altCover"
                    defaultValue={editingPost?.altCover || parsedData?.altcover || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={editingPost?.published ?? true}
                  className="w-4 h-4"
                />
                <label className="text-gray-300 text-sm">انتشار</label>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={uploading}
                  className="bg-brand-accent text-white px-6 py-2 rounded-lg font-bold hover:bg-[#FFE5B4] hover:text-brand-dark transition-colors disabled:opacity-50"
                >
                  {uploading ? 'در حال آپلود...' : editingPost ? 'بروزرسانی' : 'ذخیره و انتشار'}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowBlogForm(false); setEditingPost(null); setParsedData(null); }}
                  className="bg-gray-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-500 transition-colors"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Cases Section */}
        {activeTab === 'cases' && !showCaseForm && (
          <div>
            <button
              onClick={openNewCase}
              className="bg-brand-accent text-white px-6 py-2 rounded-lg font-bold hover:bg-[#FFE5B4] hover:text-brand-dark transition-colors mb-6"
            >
              + افزودن کیس جدید
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cases.map(gCase => {
                const images = JSON.parse(gCase.images || '[]');
                return (
                  <div key={gCase.id} className="bg-brand-primary/30 border border-brand-accent/10 rounded-lg p-4">
                    <img
                      src={gCase.thumbnail || images[0]}
                      alt={gCase.altImages || gCase.title}
                      className="w-full h-40 object-cover rounded mb-3"
                    />
                    <h3 className="text-white font-bold mb-1">{gCase.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{gCase.treatmentType} - {images.length} تصویر</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEditCase(gCase)}
                        className="text-brand-accent hover:text-white text-sm"
                      >
                        ویرایش
                      </button>
                      <button
                        onClick={() => handleDeleteCase(gCase.id)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Case Form */}
        {activeTab === 'cases' && showCaseForm && (
          <div className="bg-brand-primary/20 border border-brand-accent/20 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-6">{editingCase ? 'ویرایش کیس' : 'افزودن کیس جدید'}</h2>
            
            <form onSubmit={handleCaseSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">عنوان *</label>
                  <input
                    name="title"
                    defaultValue={editingCase?.title || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">slug *</label>
                  <input
                    name="slug"
                    defaultValue={editingCase?.slug || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">نوع درمان</label>
                  <select
                    name="treatmentType"
                    defaultValue={editingCase?.treatmentType || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                  >
                    <option value="ارتودنسی ثابت">ارتودنسی ثابت</option>
                    <option value="ارتودنسی نامرئی">ارتودنسی نامرئی</option>
                    <option value="ارتودنسی متحرک">ارتودنسی متحرک</option>
                    <option value="">سایر</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">مدت درمان</label>
                  <input
                    name="treatmentDuration"
                    defaultValue={editingCase?.treatmentDuration || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                    placeholder="مثلاً: ۱۸ ماه"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-1 text-sm">Alt تصاویر</label>
                  <input
                    name="altImages"
                    defaultValue={editingCase?.altImages || ''}
                    className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-1 text-sm">توضیحات</label>
                <textarea
                  name="description"
                  defaultValue={editingCase?.description || ''}
                  className="w-full bg-brand-primary/30 border border-brand-accent/20 rounded-lg p-3 text-white focus:outline-none focus:border-brand-accent"
                  rows={2}
                />
              </div>

              {/* Existing Images Preview & Management */}
              {existingImages.length > 0 && (
                <div>
                  <label className="block text-gray-300 mb-2 text-sm font-bold">
                    تصاویر فعلی ({existingImages.length} تصویر) - برای حذف روی ضربدر کلیک کنید
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {existingImages.map((img, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={img}
                          alt={`تصویر ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border-2 border-brand-accent/20"
                        />
                        <button
                          type="button"
                          onClick={() => removeExistingImage(index)}
                          className="absolute top-1 left-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                          title="حذف تصویر"
                        >
                          ×
                        </button>
                        {currentThumbnail === img && (
                          <span className="absolute bottom-1 right-1 bg-brand-accent text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                            شاخص
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {existingImages.length === 0 && editingCase && (
                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3">
                  <p className="text-red-300 text-sm">هیچ تصویری برای این کیس وجود ندارد. لطفاً تصاویر جدید آپلود کنید.</p>
                </div>
              )}

              {/* Add New Images */}
              <div>
                <label className="block text-gray-300 mb-1 text-sm">
                  افزودن تصاویر جدید {existingImages.length > 0 && '(به تصاویر فعلی اضافه می‌شود)'}
                </label>
                <input
                  type="file"
                  name="imageFiles"
                  multiple
                  accept="image/*"
                  className="text-gray-400 text-sm"
                />
              </div>

              {/* Thumbnail Management */}
              <div>
                <label className="block text-gray-300 mb-1 text-sm">تصویر شاخص (Thumbnail)</label>
                {currentThumbnail && (
                  <div className="mb-2 flex items-center gap-3">
                    <img
                      src={currentThumbnail}
                      alt="تصویر شاخص فعلی"
                      className="w-20 h-16 object-cover rounded-lg border-2 border-brand-accent/30"
                    />
                    <span className="text-gray-400 text-xs">تصویر شاخص فعلی</span>
                  </div>
                )}
                <input
                  type="file"
                  name="thumbnailFile"
                  accept="image/*"
                  className="text-gray-400 text-sm"
                />
                <p className="text-gray-500 text-xs mt-1">اگر فایل جدید انتخاب نکنید، تصویر شاخص فعلی حفظ می‌شود.</p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={editingCase?.published ?? true}
                  className="w-4 h-4"
                />
                <label className="text-gray-300 text-sm">انتشار</label>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={uploading}
                  className="bg-brand-accent text-white px-6 py-2 rounded-lg font-bold hover:bg-[#FFE5B4] hover:text-brand-dark transition-colors disabled:opacity-50"
                >
                  {uploading ? 'در حال آپلود...' : editingCase ? 'بروزرسانی' : 'ذخیره'}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowCaseForm(false); setEditingCase(null); setExistingImages([]); setCurrentThumbnail(''); }}
                  className="bg-gray-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-500 transition-colors"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
