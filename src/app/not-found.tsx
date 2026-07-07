import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center" dir="rtl">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-brand-accent mb-4">۴۰۴</h1>
        <h2 className="text-2xl text-white mb-4">صفحه مورد نظر یافت نشد</h2>
        <p className="text-gray-400 mb-8">ممکن است آدرس اشتباه وارد شده باشد یا صفحه حذف شده باشد.</p>
        <Link
          href="/"
          className="bg-brand-accent text-white px-6 py-3 rounded-lg font-bold hover:bg-[#FFE5B4] hover:text-brand-dark transition-colors"
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  );
}
