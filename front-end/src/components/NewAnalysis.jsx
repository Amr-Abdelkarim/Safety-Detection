import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { TokenContext } from "../context/auth";
import { analyzeContent } from "../services/analysisService";
import AnalysicSchema from "../schemas/analysicSchema";

const API_URL = "http://aman-backend.runasp.net/api/analyses";



export default function NewAnalysis() {
  const { token } = useContext(TokenContext);
  const [message, setMessage] = useState(null);
  const [result, setResult] = useState(null);

  // النوع الافتراضي من الرابط: ?type=Url أو ?type=Text
  const [params] = useSearchParams();
  const initialType = params.get("type") === "Url" ? "Url" : "Text";

  const {
    register,
    handleSubmit: submitForm, // اسم تاني عشان ما يتعارضش مع فانكشن handleSubmit بتاعتنا
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(AnalysicSchema),
    defaultValues: { contentType: initialType, content: "" },
  });

  function handleSubmit(data) {
    setMessage(null);
    setResult(null);

    // return عشان isSubmitting يفضل true لحد ما الطلب يخلص
    return analyzeContent(data)
      .then((analysis) =>
        axios.post(
          API_URL,
          { ...data, ...analysis },
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        )
      )
      .then((res) => {
        console.log(res.data);

        setResult(res.data.data);
        reset({ contentType: data.contentType, content: "" });
        setMessage({
          type: "success",
          text: res.data?.message || "تم التحليل بنجاح",
        });
      })
      .catch((err) => {
        console.log(err.response?.data || err);
        const body = err.response?.data;
        const details = body?.errors?.map((e) => e.message).join(" - ");
        setMessage({
          type: "error",
          text:
            details ||
            body?.message ||
            (err.response?.status === 401
              ? "انتهت الجلسة، سجّل دخول تاني"
              : "تعذر الاتصال بالخادم، حاول مرة أخرى"),
        });
      });
  }

  return (
    <form onSubmit={submitForm(handleSubmit)} className="flex flex-col gap-4">
      <h1 className="text-4xl font-bold">تحليل جديد</h1>

      <select
        {...register("contentType")}
        className="w-48 rounded-xl bg-[#111b33] p-3"
      >
        <option value="Text">رسالة</option>
        <option value="Url">رابط</option>
      </select>

      <textarea
        {...register("content")}
        rows={6}
        placeholder="اكتب أو الصق المحتوى هنا..."
        className="rounded-xl border border-[#1e2b4a] bg-[#111b33] p-4"
      />

      {errors.content && <p className="text-red-400">{errors.content.message}</p>}

      {message && (
        <p className={message.type === "success" ? "text-green-400" : "text-red-400"}>
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-40 rounded-xl bg-blue-600 py-3 disabled:opacity-50"
      >
        {isSubmitting ? "جاري التحليل..." : "حلّل الآن"}
      </button>

      {result && (
        <div className="rounded-2xl border border-[#1e2b4a] bg-[#111b33] p-5">
          <p>الخطورة: {result.riskLevel}</p>
          <p>الدرجة: {result.riskScore}%</p>
          <p>النوع: {result.scamType || "—"}</p>
          <p className="mt-2 text-slate-400">{result.summary}</p>
        </div>
      )}
    </form>
  );
}