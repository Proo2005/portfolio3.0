"use client";
import { useEffect, useState } from "react";

interface Education {
  college: string;
  year: string;
  gpa: string;
}

interface Socials {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  github?: string;
}

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    hobby: "",
    emails: [""],
    phones: [""],
    education: [{ college: "", year: "", gpa: "" }],
    socials: {} as Socials,
  });

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/get");
        const result = await res.json();

        if (result.success && result.data) {
          const data = result.data;

          if (!data.education || data.education.length === 0) data.education = [{ college: "", year: "", gpa: "" }];
          if (!data.emails || data.emails.length === 0) data.emails = [""];
          if (!data.phones || data.phones.length === 0) data.phones = [""];
          if (!data.socials) data.socials = {};

          setForm(data);
        }
      } catch (error) {
        console.error("Failed to load data:", error);
      }
    };

    loadData();
  }, []);

  const addEducation = () => {
    setForm(prev => ({ ...prev, education: [...prev.education, { college: "", year: "", gpa: "" }] }));
  };
  const updateEducation = (index: number, field: string, value: string) => {
    const updated = [...form.education];
    updated[index][field] = value;
    setForm({ ...form, education: updated });
  };

  const addEmail = () => setForm(prev => ({ ...prev, emails: [...prev.emails, ""] }));
  const updateEmail = (index: number, value: string) => {
    const updated = [...form.emails];
    updated[index] = value;
    setForm({ ...form, emails: updated });
  };

  const addPhone = () => setForm(prev => ({ ...prev, phones: [...prev.phones, ""] }));
  const updatePhone = (index: number, value: string) => {
    const updated = [...form.phones];
    updated[index] = value;
    setForm({ ...form, phones: updated });
  };

  const updateSocial = (platform: keyof Socials, value: string) => {
    setForm(prev => ({ ...prev, socials: { ...prev.socials, [platform]: value } }));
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
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
      </div>

      {/* AGE */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Age</label>
        <input
          className="block w-full p-3 bg-white/10"
          value={form.age}
          onChange={e => setForm({ ...form, age: e.target.value })}
        />
      </div>

      {/* HOBBY */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Hobby</label>
        <input
          className="block w-full p-3 bg-white/10"
          value={form.hobby}
          onChange={e => setForm({ ...form, hobby: e.target.value })}
        />
      </div>

      {/* EMAILS */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Emails</label>
        {form.emails.map((email, idx) => (
          <input
            key={idx}
            className="block w-full p-3 mb-2 bg-white/10"
            placeholder={`Email ${idx + 1}`}
            value={email}
            onChange={e => updateEmail(idx, e.target.value)}
          />
        ))}
        <button className="mt-2 px-3 py-1 bg-cyan-500 rounded" onClick={addEmail}>
          + Add Email
        </button>
      </div>

      {/* PHONES */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Phone Numbers</label>
        {form.phones.map((phone, idx) => (
          <input
            key={idx}
            className="block w-full p-3 mb-2 bg-white/10"
            placeholder={`Phone ${idx + 1}`}
            value={phone}
            onChange={e => updatePhone(idx, e.target.value)}
          />
        ))}
        <button className="mt-2 px-3 py-1 bg-cyan-500 rounded" onClick={addPhone}>
          + Add Phone
        </button>
      </div>

      {/* SOCIAL LINKS */}
      <div className="mb-4">
        <h2 className="block mb-2 font-medium text-lg">Social Links</h2>
        {(["instagram", "facebook", "twitter", "linkedin", "github"] as (keyof Socials)[]).map(platform => (
          <div key={platform} className="mb-2">
            <label className="block mb-1 font-medium">{platform.charAt(0).toUpperCase() + platform.slice(1)}</label>
            <input
              className="block w-full p-3 bg-white/10"
              value={form.socials[platform] || ""}
              onChange={e => updateSocial(platform, e.target.value)}
            />
          </div>
        ))}
      </div>

      {/* EDUCATION */}
      <h2 className="text-2xl font-semibold mt-6 mb-2">Education</h2>
      {form.education.map((edu, idx) => (
        <div className="bg-white/10 p-4 mb-4 rounded-lg" key={idx}>
          <div className="mb-3">
            <label className="block mb-1 font-medium">College / University</label>
            <input
              className="block w-full p-3 bg-white/10"
              value={edu.college}
              onChange={e => updateEducation(idx, "college", e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium">Year</label>
            <input
              className="block w-full p-3 bg-white/10"
              value={edu.year}
              onChange={e => updateEducation(idx, "year", e.target.value)}
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">GPA</label>
            <input
              className="block w-full p-3 bg-white/10"
              value={edu.gpa}
              onChange={e => updateEducation(idx, "gpa", e.target.value)}
            />
          </div>
        </div>
      ))}
      <button className="mt-2 p-3 bg-cyan-500" onClick={addEducation}>
        + Add More Education
      </button>

      {/* SAVE & LOGOUT */}
      <button className="block mt-5 p-3 bg-indigo-500" onClick={save}>
        Save Profile
      </button>

      <button
        className="mt-5 p-3 bg-red-500"
        onClick={() => {
          localStorage.removeItem("isAdmin");
          window.history.pushState(null, "", window.location.href);
          window.onpopstate = () => window.history.pushState(null, "", window.location.href);
          window.location.replace("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}
