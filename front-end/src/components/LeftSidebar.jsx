import { Link } from "react-router-dom";

const analysisTypes = [
  { title: "فحص الروابط", desc: "تحليل الرابط والدومين دون فتحه", color: "bg-blue-600", to: "/home/newAnalysis?type=Url" },
  { title: "تحليل الصور", desc: "استخراج النص من لقطة الشاشة", color: "bg-violet-600", to: null },
  { title: "تحليل الرسائل", desc: "فحص الرسائل بالعربي والإنجليزي", color: "bg-emerald-600", to: "/home/newAnalysis?type=Message" },
];

const cardClass =
  "flex items-center gap-4 rounded-2xl border border-[#1e2b4a] bg-[#111b33] px-[13px] py-[19px]";

export default function LeftSidebar() {
  return (
    <aside className="sticky top-0 h-screen w-[344px] shrink-0 border-r border-[#1e2b4a] bg-[#0b152b] px-5 pt-6">
      {/* زرار ابدأ تحليل جديد */}
      <Link
        to="/home/newAnalysis"
        className="flex h-[63px] w-full items-center justify-center rounded-2xl bg-blue-600 text-[17px] font-bold text-white underline underline-offset-4"
      >
        ابدأ تحليل جديد
      </Link>

      <p className="mb-3 mt-7 text-[14px] text-slate-400">اختر نوع التحليل</p>

      {/* كروت أنواع التحليل */}
      <div className="flex flex-col gap-[14px]">
        {analysisTypes.map((t) => {
          const content = (
            <>
              <div className={`h-[47px] w-[47px] shrink-0 rounded-xl ${t.color}`} />
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold text-white underline underline-offset-4">
                  {t.title}
                </h3>
                <p className="mt-1 text-[12px] text-slate-400 underline underline-offset-2">
                  {t.desc}
                </p>
              </div>
            </>
          );

          // لو مفيش رابط (تحليل الصور) يفضل كارت عادي
          return t.to ? (
            <Link key={t.title} to={t.to} className={cardClass}>
              {content}
            </Link>
          ) : (
            <div key={t.title} className={cardClass}>
              {content}
            </div>
          );
        })}
      </div>

      {/* كارت نصيحة أمان */}
      <div className="mt-6 rounded-2xl border border-[#1e2b4a] bg-[#11224a] px-5 py-5">
        <h3 className="mb-3 text-[18px] font-bold text-white">نصيحة أمان</h3>
        <p className="text-[13px] leading-[26px] text-slate-300">
          متدخلش بياناتك البنكية أو الـ OTP في أي رابط جاي في رسالة، حتى لو شكله
          رسمي.
        </p>
      </div>
    </aside>
  );
}