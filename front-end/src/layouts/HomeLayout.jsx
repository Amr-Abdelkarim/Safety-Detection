import { Outlet } from "react-router-dom";
import RightSidebar from "../components/RightSidebar";
import LeftSidebar from "../components/LeftSidebar";

export default function HomeLayout() {
  return (
    <div className="flex min-h-screen bg-[#0a1128] text-white">
      <RightSidebar />

      <main className="min-w-0 flex-1 px-[28px] py-[24px]">
        <Outlet />
      </main>

      <LeftSidebar />
    </div>
  );
}