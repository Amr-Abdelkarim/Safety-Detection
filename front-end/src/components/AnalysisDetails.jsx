import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { TokenContext } from "../context/auth";

const API = "http://aman-backend.runasp.net";
const riskText = { High: "عالية", Suspicious: "مشبوه", Low: "منخفضة" };

export default function AnalysisDetails() {
  const { id } = useParams();
  const { token } = useContext(TokenContext);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API}/api/analyses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log("details:", res.data);
        setAnalysis(res.data.data);
      })
      .catch(() => setError("تعذر تحميل التفاصيل"));
  }, [id, token]);

  if (error) return <p className="text-red-400">{error}</p>;
  if (!analysis) return <p>جاري التحميل...</p>;

  return (
    <div className="flex flex-col gap-4">
      <Link to="/home/history" className="text-blue-400">
        رجوع للسجل
      </Link>
      <h1 className="text-4xl font-bold">تفاصيل التحليل</h1>

      <div className="rounded-2xl border border-[#1e2b4a] bg-[#111b33] p-5">
        <p>الخطورة: {riskText[analysis.riskLevel] ?? analysis.riskLevel}</p>
        <p>الدرجة: {analysis.riskScore}%</p>
        <p>نوع الاحتيال: {analysis.scamType || "—"}</p>
        <p>التاريخ: {new Date(analysis.createdAt).toLocaleString("en-GB")}</p>
        {analysis.content && <p className="mt-3 break-words">{analysis.content}</p>}
        {analysis.summary && <p className="mt-3 text-slate-400">{analysis.summary}</p>}
      </div>
    </div>
  );
}
