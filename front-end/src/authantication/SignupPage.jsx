import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import styles from "./SignupPage.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import signupSchema from "../schemas/Sign";

const API_URL = "http://aman-backend.runasp.net/api/auth/register";


export default function SignupPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }
  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
  });

  function handleSubmit(data) {
    setMessage(null);
    axios
      .post(API_URL, data, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        console.log(res.data);
        setMessage({
          type: "success",
          text: res.data?.message || "تم إنشاء الحساب بنجاح",
        });
        setTimeout(() => navigate("/login"), 1500);
      })
      .catch((err) => {
        // الـ API بيرجع errors جوه response.data
        console.log(err.response?.data || err.message);
        const body = err.response?.data;
        const details = body?.errors?.map((e) => e.message).join(" - ");
        setMessage({
          type: "error",
          text: details || body?.message || "تعذر الاتصال بالخادم، حاول مرة أخرى",
        });
      });
  }

  return (
    <form
      className={styles.card}
      onSubmit={handleFormSubmit(handleSubmit)}
      autoComplete="off"
      noValidate
    >
      <div className={styles.logo}>
        <ShieldCheck size={36} color="#7dd3fc" />
        <div>
          <div className={styles.logoName}>Aman</div>
          <div className={styles.logoSlogan}>معاً ضد الاحتيال</div>
        </div>
      </div>

      <h1 className={styles.title}>إنشاء حساب جديد</h1>
      <p className={styles.subtitle}>
        سجّل الآن لتحفظ تحليلاتك وتتابعها في أي وقت.
      </p>

      {message && (
        <p
          role="status"
          className={
            message.type === "success" ? styles.successMsg : styles.errorMsg
          }
        >
          {message.text}
        </p>
      )}

      <label className={styles.label}>الاسم</label>
      <input type="text" className={styles.input} {...register("fullName")} />
      {errors.fullName && (
        <p className={styles.error}>{errors.fullName.message}</p>
      )}

      <label className={styles.label}>البريد الإلكتروني</label>
      <input type="email" className={styles.input} {...register("email")} />
      {errors.email && <p className={styles.error}>{errors.email.message}</p>}

      <label className={styles.label}>كلمة المرور</label>
      <input
        type="password"
        className={styles.input}
        {...register("password")}
      />
      {errors.password && (
        <p className={styles.error}>{errors.password.message}</p>
      )}

      <label className={styles.label}>تأكيد كلمة المرور</label>
      <input
        type="password"
        className={styles.input}
        {...register("confirmPassword")}
      />
      {errors.confirmPassword && (
        <p className={styles.error}>{errors.confirmPassword.message}</p>
      )}

      <button type="submit" className={styles.button}>
        إنشاء حساب
      </button>

      <p className={styles.register}>
        لديك حساب بالفعل؟ <a href="/login">تسجيل الدخول</a>
      </p>
    </form>
  );
}