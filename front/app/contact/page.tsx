"use client";
import { useEffect, useState } from "react";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

type UserProfile = {
  name: string;
  email?: string;
  phone?: string[];
  hobby?: string;
  education?: { college: string; year: string; gpa: string }[];
  socials?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
};

export default function ContactPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/get");
        const data = await res.json();
        if (data.success && data.data) {
          setProfile(data.data);
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p className="text-white p-10">Loading profile...</p>;
  if (!profile) return <p className="text-white p-10">No profile found.</p>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#1F1F2E] to-[#2F3C5A] text-white">
      
      {/* Profile Picture */}
      <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white/30 shadow-lg mb-6">
        <img
          src="https://avatars.githubusercontent.com/u/124602243?v=4"
          alt={profile.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name */}
      <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>

      {/* Contact Info */}
      <div className="text-center mb-6 space-y-2 text-white/80">
        {profile.email && (
          <p>
            Email:{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-cyan-400 hover:underline"
            >
              {profile.email}
            </a>
          </p>
        )}

        {profile.phone && profile.phone.length > 0 && (
          <p>
            Phone:{" "}
            {profile.phone.map((p, i) => (
              <span key={i}>
                <a href={`tel:${p}`} className="text-cyan-400 hover:underline">
                  {p}
                </a>
                {i < profile.phone!.length - 1 && ", "}
              </span>
            ))}
          </p>
        )}
      </div>

      {/* Social Links */}
      <div className="flex space-x-6">
        {profile.socials?.instagram && (
          <a
            href={profile.socials.instagram}
            target="_blank"
            className="hover:text-pink-500 transition text-2xl"
          >
            <FaInstagram />
          </a>
        )}
        {profile.socials?.facebook && (
          <a
            href={profile.socials.facebook}
            target="_blank"
            className="hover:text-blue-600 transition text-2xl"
          >
            <FaFacebook />
          </a>
        )}
        {profile.socials?.twitter && (
          <a
            href={profile.socials.twitter}
            target="_blank"
            className="hover:text-sky-400 transition text-2xl"
          >
            <FaTwitter />
          </a>
        )}
        {profile.socials?.linkedin && (
          <a
            href={profile.socials.linkedin}
            target="_blank"
            className="hover:text-blue-400 transition text-2xl"
          >
            <FaLinkedin />
          </a>
        )}
        {profile.socials?.github && (
          <a
            href={profile.socials.github}
            target="_blank"
            className="hover:text-gray-400 transition text-2xl"
          >
            <FaGithub />
          </a>
        )}
      </div>
    </div>
  );
}
