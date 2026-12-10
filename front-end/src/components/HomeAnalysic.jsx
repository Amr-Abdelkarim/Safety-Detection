import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { TokenContext } from "../context/auth";

const API = "http://aman-backend.runasp.net";

// تحويل القيم الإنجليزي لعربي (عدّلها لو القيم الحقيقية مختلفة)
const riskText = { High: "عالية", Suspicious: "مشبوه", Low: "منخفضة" };
const riskStyle = {
  High: "bg-[#4a1a24] text-red-400",
  Suspicious: "bg-[#4a3510] text-amber-400",
  Low: "bg-[#0f3a2a] text-green-400",
};
const typeText = {
  Sms: "رسالة نصية",
  Message: "رسالة نصية",
  Text: "رسالة نصية",
  Url: "رابط",
  Link: "رابط",
  Image: "صورة",
  Screenshot: "صورة",
};

export default function HomeAnalysic() {
  const { fullName, token } = useContext(TokenContext);
  const [stats, setStats] = useState(null);
  const [scamTypes, setScamTypes] = useState([]);
  const [analyses, setAnalyses] = useState([]);

  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` };

    axios
      .get(`${API}/api/dashboard/stats`, { headers })
      .then((res) => setStats(res.data.data))
      .catch((err) => console.log(err.response?.data || err));

    axios
      .get(`${API}/api/dashboard/scam-types`, { headers })
      .then((res) => {
        console.log("scam-types:", res.data);
        setScamTypes(res.data.data);
      })
      .catch((err) => console.log(err.response?.data || err));

    axios
      .get(`${API}/api/analyses`, { headers, params: { limit: 5 } })
      .then((res) => {
        console.log("analyses:", res.data);
        setAnalyses(res.data.data.items);
      })
      .catch((err) => console.log(err.response?.data || err));
  }, [token]);

  const total = stats?.totalAnalyses ?? 0;
  const low = stats?.lowRiskCount ?? 0;
  const sus = stats?.suspiciousCount ?? 0;
  const high = stats?.highRiskCount ?? 0;

  const lowPct = total ? (low / total) * 100 : 0;
  const susPct = total ? (sus / total) * 100 : 0;
  const highPct = total ? (high / total) * 100 : 0;

  const maxCount = Math.max(1, ...scamTypes.map((s) => s.count));

  return (
    <div className="flex flex-col gap-6">
      {/* الهيدر */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold">مرحباً، {fullName}</h1>
          <p className="mt-3 text-slate-400">
            حلّل أي رسالة أو رابط أو صورة للكشف عن محاولات الاحتيال.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-blue-600" />
          <div>
            <p className="font-semibold">{fullName}</p>
            <p className="text-sm text-slate-500">مستخدم عادي</p>
          </div>
        </div>
      </div>

      {/* كروت الإحصائيات */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-2xl border border-blue-900 bg-[#0f1c40] p-5">
          <p className="text-4xl font-bold">{stats?.totalAnalyses ?? "-"}</p>
          <p className="mt-3 text-slate-300">إجمالي التحليلات</p>
        </div>
        <div className="rounded-2xl border border-emerald-900 bg-[#0f2a28] p-5">
          <p className="text-4xl font-bold">{stats?.lowRiskCount ?? "-"}</p>
          <p className="mt-3 text-slate-300">مخاطر منخفضة</p>
        </div>
        <div className="rounded-2xl border border-yellow-900 bg-[#2a2210] p-5">
          <p className="text-4xl font-bold">{stats?.suspiciousCount ?? "-"}</p>
          <p className="mt-3 text-slate-300">مشبوه</p>
        </div>
        <div className="rounded-2xl border border-red-900 bg-[#2a151e] p-5">
          <p className="text-4xl font-bold">{stats?.highRiskCount ?? "-"}</p>
          <p className="mt-3 text-slate-300">احتمال احتيال عالي</p>
        </div>
      </div>

      {/* الرسومات */}
      <div className="grid grid-cols-2 gap-4">
        {/* توزيع الخطورة */}
        <div className="rounded-2xl border border-[#1e2b4a] bg-[#111b33] p-6">
          <h2 className="mb-6 text-xl font-bold">توزيع مستويات الخطورة</h2>
          <div className="flex items-center justify-between">
            <div
              className="flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: total
                  ? `conic-gradient(#22c55e 0 ${lowPct}%, #f59e0b ${lowPct}% ${lowPct + susPct}%, #ef4444 ${lowPct + susPct}% 100%)`
                  : "#1e2b4a",
              }}
            >
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#111b33] text-3xl font-bold">
                {total}
              </div>
            </div>

            <div className="flex flex-col gap-4 text-slate-300">
              <p>● منخفضة — <span dir="ltr">{lowPct.toFixed(1)}%</span></p>
              <p>● مشبوهة — <span dir="ltr">{susPct.toFixed(1)}%</span></p>
              <p>● عالية — <span dir="ltr">{highPct.toFixed(1)}%</span></p>
            </div>
          </div>
        </div>

        {/* أنواع الاحتيال */}
        <div className="rounded-2xl border border-[#1e2b4a] bg-[#111b33] p-6">
          <h2 className="mb-6 text-xl font-bold">أنواع الاحتيال المكتشفة</h2>
          <div className="flex flex-col gap-5">
            {scamTypes.length === 0 && (
              <p className="text-slate-500">لا توجد بيانات بعد</p>
            )}
            {scamTypes.map((s) => (
              <div key={s.scamType} className="flex items-center gap-4">
                <span className="w-36">{s.scamType}</span>
                <div className="h-4 w-full">
                  <div
                    className="h-4 rounded-full bg-blue-600"
                    style={{ width: `${(s.count / maxCount) * 100}%` }}
                  />
                </div>
                <span>{s.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* آخر التحليلات */}
      <div className="rounded-2xl border border-[#1e2b4a] bg-[#111b33] p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">آخر التحليلات</h2>
          <button className="text-blue-400 underline">عرض الكل</button>
        </div>

        <table className="w-full text-start">
          <thead>
            <tr className="border-b border-[#1e2b4a] text-slate-400">
              <th className="pb-4 text-start font-normal">النوع</th>
              <th className="pb-4 text-start font-normal">نوع الاحتيال</th>
              <th className="pb-4 text-start font-normal">درجة الثقة</th>
              <th className="pb-4 text-start font-normal">الخطورة</th>
              <th className="pb-4 text-start font-normal">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {analyses.length === 0 && (
              <tr>
                <td colSpan={5} className="py-5 text-slate-500">
                  لا توجد تحليلات بعد
                </td>
              </tr>
            )}
            {analyses.map((a) => (
              <tr key={a.id} className="border-b border-[#1e2b4a]">
                <td className="py-5">{typeText[a.contentType] ?? a.contentType}</td>
                <td>{a.scamType || "—"}</td>
                <td>{a.riskScore}%</td>
                <td>
                  <span className={`rounded-lg px-4 py-2 ${riskStyle[a.riskLevel]}`}>
                    {riskText[a.riskLevel] ?? a.riskLevel}
                  </span>
                </td>
                <td dir="ltr" className="text-start">
                  {new Date(a.createdAt).toLocaleString("en-GB")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-slate-500">
        النتيجة تقديرية وليست ضماناً إن المحتوى آمن أو احتيالي.
      </p>
    </div>
  );
}