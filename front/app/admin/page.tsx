"use client";
import { useRouter } from "next/navigation";
import AdminLogin from "../components/AdminLogin";

export default function AdminPage() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push("/admindashboard");
  };

  return <AdminLogin onSuccess={handleSuccess} />;
}
