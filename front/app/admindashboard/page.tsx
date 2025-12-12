"use client";
import { useEffect, useState } from "react";

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    hobby: "",
    education: [{ college: "", year: "", gpa: "" }],
  });

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/get");
        const result = await res.json();

        if (result.success && result.data) {
          if (!result.data.education || result.data.education.length === 0) {
            result.data.education = [{ college: "", year: "", gpa: "" }];
          }
          setForm(result.data);
        }
      } catch (error) {
        console.error("Failed to load data:", error);
      }
    };

    loadData();
  }, []);

  const addEducation = () => {
    setForm((prev) => ({
      ...prev,
      education: [...prev.education, { college: "", year: "", gpa: "" }],
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const updated = [...form.education];
    updated[index][field] = value;
    setForm({ ...form, education: updated });
  };

  const save = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await res.json();
      if (!result.success) throw new Error();

      alert("Profile saved!");
    } catch (err) {
      alert("Failed to save.");
    }
  };

  return (
    <div className="min-h-screen p-10 text-white">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* NAME */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Name</label>
        <input
          className="block w-full p-3 bg-white/10"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      {/* AGE */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Age</label>
        <input
          className="block w-full p-3 bg-white/10"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
      </div>

      {/* HOBBY */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Hobby</label>
        <input
          className="block w-full p-3 bg-white/10"
          value={form.hobby}
          onChange={(e) => setForm({ ...form, hobby: e.target.value })}
        />
      </div>

      {/* EDUCATION */}
      <h2 className="text-2xl font-semibold mt-6 mb-2">Education</h2>

      {form.education.map((edu, index) => (
        <div className="bg-white/10 p-4 mb-4 rounded-lg" key={index}>
          <div className="mb-3">
            <label className="block mb-1 font-medium">College / University</label>
            <input
              className="block w-full p-3 bg-white/10"
              value={edu.college}
              onChange={(e) =>
                updateEducation(index, "college", e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label className="block mb-1 font-medium">Year</label>
            <input
              className="block w-full p-3 bg-white/10"
              value={edu.year}
              onChange={(e) =>
                updateEducation(index, "year", e.target.value)
              }
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">GPA</label>
            <input
              className="block w-full p-3 bg-white/10"
              value={edu.gpa}
              onChange={(e) =>
                updateEducation(index, "gpa", e.target.value)
              }
            />
          </div>
        </div>
      ))}

      <button className="mt-2 p-3 bg-cyan-500" onClick={addEducation}>
        + Add More Education
      </button>

      <button className="block mt-5 p-3 bg-indigo-500" onClick={save}>
        Save Profile
      </button>

      {/* LOGOUT BUTTON FIX */}
      <button
  className="mt-5 p-3 bg-red-500"
  onClick={() => {
    // Remove admin authentication
    localStorage.removeItem("isAdmin");

    // Block back button completely
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = () => {
      window.history.pushState(null, "", window.location.href);
    };

    // Redirect to home
    window.location.replace("/");
  }}
>
  Logout
</button>

    </div>
  );
}
