import { useEffect, useState } from "react";
import useDebounce from "../../hooks/useDebounce";

export default function Search() {
  const [courses, setCourses] = useState([]);
  const [keyword, setKeyword] = useState("");
  const debouncedQuery = useDebounce(keyword, 500);
  const controller = new AbortController();

  const fetchCourses = async () => {
    const response = await fetch(
      "http://localhost/react-train/api/courses.php?q=" + debouncedQuery,
      { signal: controller.signal },
    );
    const data = await response.json();
    setCourses(data.data);
  };

  useEffect(() => {
    fetchCourses();
    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);
  return (
    <section className="bg-slate-50 text-slate-800 min-h-screen">
      <main className="max-w-5xl mx-auto px-4 py-12">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">
            دوره‌های برنامه‌نویسی
          </h1>
          <p className="mt-2 text-slate-500">
            دوره‌ی مناسب خودت را پیدا کن و یادگیری را شروع کن
          </p>
        </header>

        <div className="relative max-w-2xl mx-auto mb-12">
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7"></circle>
            <path d="M21 21l-4.3-4.3" strokeLinecap="round"></path>
          </svg>
          <input
            type="search"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
            }}
            placeholder="جستجوی دوره، مثلاً ری‌اکت، پایتون ..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-4 pr-12 pl-4 text-base shadow-sm
               placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition"
          />
        </div>

        <section className="grid gap-6 sm:grid-cols-2">
          {courses.map((course) => (
            <article
              key={course.id}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
            >
              <div className="h-36 bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-5xl font-black text-white/90">
                &lt;/&gt;
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold bg-sky-50 text-sky-700 px-2.5 py-1 rounded-full">
                    {course.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {course.courseCount} جلسه
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  {course.title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-500">
                  {course.description}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-bold text-indigo-600">
                    {course.price.toLocaleString()} تومان
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </section>
  );
}
