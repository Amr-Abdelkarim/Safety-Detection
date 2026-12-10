import { ShieldCheck } from "lucide-react";
import styles from "./ForgotPasswordPage.module.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

const API_URL = "http://aman-backend.runasp.net/api/auth/forgot-password";

const forgotSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("صيغة البريد الإلكتروني غير صحيحة"),
});

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotSchema),
    mode: "onTouched",
  });

  function handleSubmit(data) {
    axios
      .post(API_URL, data, {
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        console.log(res.data);
        alert(res.data.message);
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

      <h1 className={styles.title}>نسيت كلمة المرور؟</h1>
      <p className={styles.subtitle}>
        أدخل بريدك الإلكتروني وسنرسل لك رابطًا لإعادة تعيين كلمة المرور.
      </p>

      <label className={styles.label}>البريد الإلكتروني</label>
      <input type="email" className={styles.input} {...register("email")} />
      {errors.email && <p className={styles.error}>{errors.email.message}</p>}

      <button type="submit" className={styles.button}>
        إرسال الرابط
      </button>

      <p className={styles.register}>
        تذكرت كلمة المرور؟ <a href="/login">تسجيل الدخول</a>
      </p>
    </form>
  );
}