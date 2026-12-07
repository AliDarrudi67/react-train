import { Link, useLocation } from "react-router";

const Header = () => {
  const location = useLocation();

  const menus = [
    { title: "فرم", path: "/form", icon: "📝" },
    { title: "آب و هوا", path: "/weather", icon: "🌤️" },
    { title: "لیست کارها", path: "/todo-list", icon: "✅" },
    { title: "فروشگاه", path: "/shop", icon: "🛍️" },
    { title: "جستجو", path: "/search", icon: "🔍" },
  ];

  return (
    <header
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="min-h-20 flex flex-col md:flex-row items-center justify-between gap-4 py-4">
          {/* Logo */}
          <Link to="/search" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl shadow-lg shadow-blue-500/20 group-hover:scale-105 transition">
              ⚡
            </div>

            <div>
              <h1 className="font-black text-lg text-slate-800">
                Mini Projects
              </h1>
              <p className="text-xs text-slate-400">مجموعه پروژه‌های من</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav>
            <ul className="flex items-center justify-center flex-wrap gap-2">
              {menus.map((menu) => {
                const isActive = location.pathname === menu.path;

                return (
                  <li key={menu.path}>
                    <Link
                      to={menu.path}
                      className={`
                        flex items-center gap-2 px-4 py-2.5 rounded-xl
                        text-sm font-medium transition-all duration-200
                        ${
                          isActive
                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                            : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                        }
                      `}
                    >
                      <span>{menu.icon}</span>
                      <span>{menu.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
