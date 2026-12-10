import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { TokenContext } from "../context/auth";

const API = "http://aman-backend.runasp.net";
const riskText = { High: "عالية", Suspicious: "مشبوه", Low: "منخفضة" };
// history 
export default function History() {
  const { token } = useContext(TokenContext);
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios
      .get(`${API}/api/analyses`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setAnalyses(res.data.data.items))
      .catch(() => setError("تعذر تحميل السجل"))
      .finally(() => setLoading(false));
  }, [token]);

  function deleteAnalysis(id) {
    if (!window.confirm("متأكد إنك عايز تحذف التحليل؟")) return;
    setError("");

    axios
      .delete(`${API}/api/analyses/${id}`, { headers })
      .then(() => setAnalyses((prev) => prev.filter((a) => a.id !== id)))
      .catch(() => setError("تعذر الحذف"));
  }

  if (loading) return <p>جاري التحميل...</p>;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-4xl font-bold">سجل التحليلات</h1>

      {error && <p className="text-red-400">{error}</p>}
      {!error && analyses.length === 0 && (
        <p className="text-slate-500">لا توجد تحليلات بعد</p>
      )}

      {analyses.map((a) => (
        <div
          key={a.id}
          className="flex items-center justify-between rounded-2xl border border-[#1e2b4a] bg-[#111b33] p-5"
        >
          <div>
            <p className="font-semibold">{a.scamType || "—"}</p>
            <p className="text-sm text-slate-400">
              الخطورة: {riskText[a.riskLevel] ?? a.riskLevel} ({a.riskScore}%)
            </p>
            <p className="text-sm text-slate-500">
              {new Date(a.createdAt).toLocaleString("en-GB")}
            </p>
          </div>

          <div className="flex gap-4">
            <Link to={`/home/history/${a.id}`} className="text-blue-400">
              التفاصيل
            </Link>
            <button onClick={() => deleteAnalysis(a.id)} className="text-red-400">
              حذف
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
