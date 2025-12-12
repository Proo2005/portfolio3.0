"use client";
import { useEffect, useState } from "react";

interface Education {
  college: string;
  year: string;
  gpa: string;
}

interface Profile {
  name: string;
  age: string;
  hobby: string;
  education: Education[];
}

export default function AboutPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch("http://localhost:5000/api/admin/get");
        const data = await res.json();
        if (data.success && data.data) {
          // Ensure at least one education entry
          if (!data.data.education || data.data.education.length === 0) {
            data.data.education = [{ college: "", year: "", gpa: "" }];
          }
          setProfile(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500">
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500">
        <p>No profile data found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1F1F2E] to-[#2F3C5A] text-white p-10">
      <h1 className="text-4xl font-bold mb-10 text-center">About Me</h1>

      <div className="max-w-4xl mx-auto space-y-10">
        {/* Basic Info */}
        <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-xl border border-white/20 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Basic Information</h2>
          <p><span className="font-semibold">Name:</span> {profile.name}</p>
          <p><span className="font-semibold">Age:</span> {profile.age}</p>
          <p><span className="font-semibold">Hobby:</span> {profile.hobby}</p>
        </div>

        {/* Education */}
        <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-xl border border-white/20 shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Education</h2>
          <div className="space-y-4">
            {profile.education.map((edu, index) => (
              <div key={index} className="bg-white/20 p-4 rounded-xl border border-white/30">
                <p><span className="font-semibold">College / University:</span> {edu.college}</p>
                <p><span className="font-semibold">Year:</span> {edu.year}</p>
                <p><span className="font-semibold">GPA:</span> {edu.gpa}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hobbies / Interests */}
        {profile.hobby && (
          <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-xl border border-white/20 shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Hobbies & Interests</h2>
            <p>{profile.hobby}</p>
          </div>
        )}
      </div>
    </div>
  );
}
