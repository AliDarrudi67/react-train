import { useEffect, useState } from "react";
import "./notFound.css";
const ROUTE = "M392 62 C330 6 262 78 196 36 S96 46 58 40";
export default function NotFound({
  homeHref = "/",
  homeLabel = "بازگشت به صفحه‌ی اصلی",
}) {
  // اگر کاربر انیمیشن را کم کرده باشد، هواپیما ثابت در مقصد می‌ماند
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    );
  }, []);

  return (
    <main className="nf" dir="rtl">
      <section className="nf-ticket" aria-labelledby="nf-title">
        <div className="nf-main">
          <svg
            className="nf-route"
            viewBox="0 0 420 90"
            role="img"
            aria-label="مسیری که به مقصد نامشخص می‌رسد"
          >
            <path id="nf-route" className="nf-route-path" d={ROUTE} />
            <circle className="nf-route-end" cx="46" cy="40" r="14" />
            <text className="nf-route-q" x="46" y="45">
              ؟
            </text>

            <g
              className="nf-plane"
              transform={still ? "translate(70 41) rotate(190)" : undefined}
            >
              <path d="M-10 -6 L12 0 L-10 6 L-6 0 Z" />
              {!still && (
                <animateMotion
                  dur="2.4s"
                  rotate="auto"
                  fill="freeze"
                  calcMode="spline"
                  keyTimes="0;1"
                  keySplines="0.25 0.1 0.25 1"
                >
                  <mpath href="#nf-route" />
                </animateMotion>
              )}
            </g>
          </svg>

          <p className="nf-code" aria-hidden="true">
            ۴۰۴
          </p>
          <h1 className="nf-title" id="nf-title">
            این صفحه پیدا نشد
          </h1>
          <p className="nf-text">
            آدرس را اشتباه وارد کرده‌اید یا صفحه جابه‌جا شده است. از صفحه‌ی اصلی
            دوباره شروع کنید و شهر یا هتل مقصد را جستجو کنید.
          </p>

          <div className="nf-actions">
            <a className="nf-btn nf-btn--primary" href={homeHref}>
              {homeLabel}
            </a>
            <button
              className="nf-btn"
              type="button"
              onClick={() => window.history.back()}
            >
              صفحه‌ی قبل
            </button>
          </div>
        </div>

        <aside className="nf-stub" aria-hidden="true">
          <div>
            <p className="nf-stub-label">وضعیت</p>
            <p className="nf-stub-value nf-stub-value--alert">مسیر پیدا نشد</p>
          </div>
          <div>
            <p className="nf-stub-label">کد خطا</p>
            <p className="nf-stub-value">۴۰۴</p>
          </div>
          <div className="nf-barcode" />
        </aside>
      </section>
    </main>
  );
}
