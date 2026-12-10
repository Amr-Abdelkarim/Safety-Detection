import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Layout from "./layouts/Layout";
import LoginPage from "./authantication/LoginPage";
import SignupPage from "./authantication/SignupPage";
import ForgotPasswordPage from "./authantication/ForgotPasswordPage";
import ResetPasswordPage from "./authantication/ResetPasswordPage";
import ProtectRoute from "./routs/ProtectRoute";
import { TokenProvider } from "./context/auth";
import HomeLayout from "./layouts/HomeLayout";
import HomeAnalysic from "./components/HomeAnalysic";
import NewAnalysis from "./components/NewAnalysis";
import History from "./components/History";
import AnalysisDetails from "./components/AnalysisDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <LoginPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <SignupPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
      { path: "reset-password", element: <ResetPasswordPage /> },
    ],
  },
  {
    path: "/home",
    element: (
      <ProtectRoute>
        <HomeLayout />
      </ProtectRoute>
    ),
    children: [
      { index: true, element: <Navigate to="homeAnalysic" /> },
      { path: "homeAnalysic", element: <HomeAnalysic /> },
      { path: "newAnalysis", element: <NewAnalysis /> },
      { path: "history", element: <History /> },
      { path: "history/:id", element: <AnalysisDetails /> },
    ],
  },
]);

function App() {
  return (
    <TokenProvider>
      <RouterProvider router={router} />
    </TokenProvider>
  );
}

export default App;