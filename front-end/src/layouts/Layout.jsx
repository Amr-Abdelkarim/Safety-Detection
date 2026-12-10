import { Outlet } from "react-router-dom";
import { Check, AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";
import styles from "./Layout.module.css";

export default function Layout() {
  return (
    
    <div dir="rtl" className={styles.page}>
      <Outlet />

      <section className={styles.info}>
        <div className={styles.bigIcon}>
          <ShieldCheck size={80} color="#7dd3fc" />
        </div>

        <h2 className={styles.infoTitle}>احمِ نفسك ومن حولك</h2>
        <p className={styles.infoText}>
          حلّل أي رسالة أو رابط أو صورة للكشف عن محاولات الاحتيال.
        </p>

        <div className={`${styles.status} ${styles.safe}`}>
          <span className={`${styles.circle} ${styles.safeCircle}`}>
            <Check size={24} strokeWidth={3} color="white" />
          </span>
          <div>
            <div className={styles.statusTitle}>آمن</div>
            <div className={styles.statusText}>
              لا توجد مؤشرات احتيال واضحة، وهذا ليس ضماناً كاملاً.
            </div>
          </div>
        </div>

        <div className={`${styles.status} ${styles.warn}`}>
          <span className={`${styles.circle} ${styles.warnCircle}`}>
            <AlertTriangle size={24} color="white" />
          </span>
          <div>
            <div className={styles.statusTitle}>مشبوه</div>
            <div className={styles.statusText}>
              محتوى يحتاج إلى مراجعة قبل التعامل معه.
            </div>
          </div>
        </div>

        <div className={`${styles.status} ${styles.danger}`}>
          <span className={`${styles.circle} ${styles.dangerCircle}`}>
            <ShieldAlert size={24} color="white" />
          </span>
          <div>
            <div className={styles.statusTitle}>احتيال عالي الخطورة</div>
            <div className={styles.statusText}>
              مؤشرات قوية على وجود محاولة احتيال.
            </div>
          </div>
        </div>

        <p className={styles.note}>
          النتائج تقديرية وليست ضماناً بأن المحتوى آمن أو احتيالي.
        </p>
      </section>
    </div>
  );
}
