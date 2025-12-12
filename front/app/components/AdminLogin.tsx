"use client";
import { useState, FormEvent } from "react";

type AdminLoginProps = {
  onSuccess: () => void;
};

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();

    if (pass === process.env.NEXT_PUBLIC_ADMIN_PASSCODE) {
      setError("");
      onSuccess(); // redirect
    } else {
      setError("Incorrect passcode");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-cyan-500">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl border border-white/20 w-80 shadow-xl"
      >
        <h2 className="text-center text-white text-2xl font-bold mb-6">
          Admin Access
        </h2>

        <input
          type="password"
          placeholder="Enter passcode"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          className="w-full px-4 py-3 bg-white/10 text-white rounded-xl border border-white/30 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />

        {error && <p className="text-red-300 mt-2 text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full mt-5 py-3 rounded-xl text-white font-semibold 
                     bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-lg hover:opacity-90 transition duration-200"
        >
          Login
        </button>
      </form>
    </div>
  );
}
