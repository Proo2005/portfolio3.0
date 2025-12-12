"use client";
import { useRouter } from "next/navigation";

import AdminDashboard from "../../components/AdminDashboard";

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/admin"); // back to login
  };

  return <AdminDashboard onLogout={handleLogout} />;
}
