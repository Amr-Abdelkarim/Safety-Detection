import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import styles from "./ResetPasswordPage.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const API_URL = "http://aman-backend.runasp.net/api/auth/reset-password";

const resetSchema = z
  .object({
    newPassword: z
      .string()
      .min(1, "كلمة المرور الجديدة مطلوبة")
      .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
      .regex(/[A-Z]/, "يجب أن تحتوي على حرف إنجليزي كبير واحد على الأقل")
      .regex(/[a-z]/, "يجب أن تحتوي على حرف إنجليزي صغير واحد على الأقل")
      .regex(/[0-9]/, "يجب أن تحتوي على رقم واحد على الأقل")
      .regex(/[^A-Za-z0-9]/, "يجب أن تحتوي على رمز خاص واحد على الأقل"),
    confirmNewPassword: z.string().min(1, "تأكيد كلمة المرور مطلوب"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "كلمتا المرور غير متطابقتين",
    path: ["confirmNewPassword"],
  });

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetSchema),
    mode: "onTouched",
  });

  // الإيميل والتوكن بييجوا من الرابط اللي اتبعت في الإيميل
  const email = searchParams.get("email");
  const token = searchParams.get("token");

  function handleSubmit(data) {
    const body = { email, token, ...data };

    axios
      .post(API_URL, body, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        console.log(res.data);
        navigate("/login");
      })
      .catch((err) => {
        console.log(err.response?.data || err.message);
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

      <h1 className={styles.title}>إعادة تعيين كلمة المرور</h1>
      <p className={styles.subtitle}>أدخل كلمة المرور الجديدة لحسابك.</p>

      <label className={styles.label}>كلمة المرور الجديدة</label>
      <div className={styles.passwordRow}>
        <input
          type={showPassword ? "text" : "password"}
          className={styles.input}
          {...register("newPassword")}
        />
        <button
          type="button"
          className={styles.showButton}
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "إخفاء" : "إظهار"}
        </button>
      </div>
      {errors.newPassword && (
        <p className={styles.error}>{errors.newPassword.message}</p>
      )}

      <label className={styles.label}>تأكيد كلمة المرور الجديدة</label>
      <input
        type={showPassword ? "text" : "password"}
        className={styles.input}
        {...register("confirmNewPassword")}
      />
      {errors.confirmNewPassword && (
        <p className={styles.error}>{errors.confirmNewPassword.message}</p>
      )}

      <button type="submit" className={styles.button}>
        حفظ كلمة المرور
      </button>

      <p className={styles.register}>
        <a href="/login">العودة لتسجيل الدخول</a>
      </p>
    </form>
  );
}