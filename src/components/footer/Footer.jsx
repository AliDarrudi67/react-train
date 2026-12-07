import "./Footer.css";
export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <h2 className="text-white text-2xl font-bold">پروژه‌های من</h2>
            <p className="text-sm leading-7 text-slate-400">
              مجموعه‌ای از پروژه‌های تمرینی و کاربردی با React و Tailwind CSS.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">دسترسی سریع</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="/form" className="hover:text-white transition">
                  پروژه فرم
                </a>
              </li>
              <li>
                <a href="/weather" className="hover:text-white transition">
                  آب و هوا
                </a>
              </li>
              <li>
                <a href="/todo-list" className="hover:text-white transition">
                  لیست کارها
                </a>
              </li>
              <li>
                <a href="/shop" className="hover:text-white transition">
                  فروشگاه
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">درباره پروژه</h3>
            <p className="text-sm leading-7 text-slate-400">
              ساخته شده با ❤️ و تکنولوژی‌های مدرن فرانت‌اند.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© 2026 تمامی حقوق محفوظ است.</p>
          <p>Designed with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
