import { useState, useContext } from "react";
import { ShieldCheck } from "lucide-react";
import styles from "./LoginPage.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { TokenContext } from "../context/auth";
import loginSchema from "../schemas/Login.js";

const API_URL = "http://aman-backend.runasp.net/api/auth/login";


export default function LoginPage() {
  const navigate = useNavigate();
  const { setToken, setFullName } = useContext(TokenContext); // ✅ ضفنا setFullName
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }
  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(data) {
    setMessage(null);
    axios
      .post(API_URL, data, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        console.log(res.data);

        const accessToken = res.data.data.accessToken;
        const fullName = res.data.data.user.fullName; // ✅ الاسم من رد الـ API

        localStorage.setItem("token", accessToken); // حفظ في localStorage
        localStorage.setItem("fullName", fullName); // ✅ حفظ الاسم
        setToken(accessToken); // تحديث الكونتكست
        setFullName(fullName); // ✅ تحديث الاسم في الكونتكست

        setMessage({
          type: "success",
          text: res.data?.message || "تم تسجيل الدخول بنجاح",
        });
        setTimeout(() => navigate("/home"), 1000);
      })
      .catch((err) => {
        console.log(err.response?.data || err);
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

      <h1 className={styles.title}>تسجيل الدخول</h1>
      <p className={styles.subtitle}>
        اطّلع على تحليلاتك السابقة وابدأ تحليلاً جديداً.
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

      <label className={styles.label}>البريد الإلكتروني</label>
      <input type="email" className={styles.input} {...register("email")} />
      {errors.email && <p className={styles.error}>{errors.email.message}</p>}

      <label className={styles.label}>كلمة المرور</label>
      <div className={styles.passwordRow}>
        <input
          type={showPassword ? "text" : "password"}
          className={styles.input}
          {...register("password")}
        />
        <button
          type="button"
          className={styles.showButton}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "إخفاء" : "إظهار"}
        </button>
      </div>
      {errors.password && (
        <p className={styles.error}>{errors.password.message}</p>
      )}

      <a href="/forgot-password" className={styles.forgot}>
        هل نسيت كلمة المرور؟
      </a>

      <button type="submit" className={styles.button}>
        تسجيل الدخول
      </button>

      <p className={styles.register}>
        ليس لديك حساب؟ <a href="/register">إنشاء حساب جديد</a>
      </p>
    </form>
  );
}