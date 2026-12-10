import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { TokenContext } from "../context/auth";

const navLink =
  "flex h-[60px] w-full items-center rounded-xl ps-[17px] text-[17px] underline underline-offset-[3px]";

const menuItems = [
  { label: "الرئيسية", to: "/home/homeAnalysic" },
  { label: "تحليل جديد", to: "/home/newAnalysis" },
  { label: "سجل التحليلات", to: "/home/history" },
  { label: "الإعدادات", to: null }, // لسه ما اتعملتش الصفحة
];

export default function RightSidebar() {
  const { setToken, setFullName } = useContext(TokenContext);
  const navigate = useNavigate();

  function logOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("fullName");
    setToken(null);
    setFullName(null);
    navigate("/login");
  }

  return (
    <aside className="sticky top-0 flex h-screen w-[267px] shrink-0 flex-col border-l border-[#1e2b4a] bg-[#0b1832] pt-[28px]">
      {/* الشعار */}
      <div className="mb-10 ps-[24px] leading-[1.15]">
        <h1 className="text-[32px] font-bold text-white">Aman</h1>
        <p className="text-[14px] text-[#8b9bb8]">معاك ضد الاحتيال</p>
      </div>

      {/* القائمة */}
      <nav className="flex flex-col gap-[10px] pe-[8px] ps-[19px]">
        {menuItems.map((item) =>
          item.to ? (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `${navLink} ${
                  isActive ? "bg-blue-600 text-[#e8eeff]" : "text-[#c0cae0]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ) : (
            <button key={item.label} className={`${navLink} text-[#c0cae0]`}>
              {item.label}
            </button>
          )
        )}
      </nav>

      {/* تسجيل الخروج */}
      <div className="mb-[25px] mt-auto pe-[8px] ps-[19px]">
        <button onClick={logOut} className={`${navLink} text-[#c0cae0]`}>
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}