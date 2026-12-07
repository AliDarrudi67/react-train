import { Link } from "react-router";

const projects = [
  {
    title: "پروژه فرم",
    description: "فرم‌های ورود و ثبت‌نام",
    path: "/form",
    icon: "📝",
    color: "from-blue-500 to-indigo-500",
  },
  {
    title: "پروژه آب و هوا",
    description: "نمایش وضعیت آب و هوای شهرها",
    path: "/weather",
    icon: "🌤️",
    color: "from-sky-400 to-blue-500",
  },
  {
    title: "لیست کارها",
    description: "مدیریت کارهای روزانه",
    path: "/todo-list",
    icon: "✅",
    color: "from-emerald-400 to-green-600",
  },
  {
    title: "فروشگاه",
    description: "نمایش محصولات و خرید",
    path: "/shop",
    icon: "🛍️",
    color: "from-orange-400 to-red-500",
  },
  {
    title: "پروژه جستجو",
    description: "جستجو و فیلتر اطلاعات",
    path: "/search",
    icon: "🔍",
    color: "from-purple-500 to-violet-600",
  },
];

const Home = () => {
  return (
    <main className="min-h-[70vh] bg-slate-50 py-16 px-5" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            🚀 به مجموعه پروژه‌های من خوش آمدید
          </span>

          <h1 className="text-3xl md:text-5xl font-black text-slate-800 mb-5">
            دنیایی از پروژه‌های
            <span className="text-blue-600"> کاربردی</span>
          </h1>

          <p className="text-slate-500 max-w-xl mx-auto leading-8">
            از طریق کارت‌های زیر می‌توانید وارد پروژه‌های مختلف شوید و امکانات
            هرکدام را بررسی کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.path}
              to={project.path}
              className="group bg-white rounded-3xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl shadow-lg mb-6`}
              >
                {project.icon}
              </div>

              <h2 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition">
                {project.title}
              </h2>

              <p className="text-sm text-slate-500 leading-7">
                {project.description}
              </p>

              <div className="mt-6 flex items-center justify-between text-blue-600 text-sm font-semibold">
                <span>مشاهده پروژه</span>
                <span className="group-hover:-translate-x-2 transition-transform">
                  ←
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Home;
