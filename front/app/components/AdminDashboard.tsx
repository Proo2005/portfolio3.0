"use client";

type AdminDashboardProps = {
  onLogout: () => void;
};

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1F1F2E] to-[#2F3C5A] text-white p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={onLogout}
          className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Content */}
      <p>Welcome to the admin panel!</p>
      {/* You can add your form or dashboard components here */}
    </div>
  );
}
