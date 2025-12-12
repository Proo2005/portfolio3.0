"use client";
import { useEffect, useState } from "react";

export default function ProjectsPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [filteredRepos, setFilteredRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const GITHUB_USERNAME = "Proo2005"; // <-- change this

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos`
        );

        const data = await res.json();
        setRepos(data);
        setFilteredRepos(data);
      } catch (error) {
        console.error("Error loading repos:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  // Filter repos based on search input
  useEffect(() => {
    const filtered = repos.filter((repo) =>
      repo.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredRepos(filtered);
  }, [search, repos]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1F1F2E] to-[#2F3C5A] text-white p-10">
      <h1 className="text-4xl font-bold mb-6">My Projects</h1>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search repositories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 mb-8 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
      />

      {loading ? (
        <p className="text-white/70">Fetching your GitHub repositories...</p>
      ) : filteredRepos.length === 0 ? (
        <p className="text-white/70">No repositories found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRepos.map((repo) => (
            <div
              key={repo.id}
              className="bg-white/10 backdrop-blur-xl border border-white/20 
                         p-5 rounded-2xl hover:bg-white/20 transition shadow-lg"
            >
              {/* Repo Image */}
              <img
                src={`https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repo.name}`}
                alt={repo.name}
                className="rounded-xl mb-4 shadow-md"
              />

              {/* Repo Name */}
              <h2 className="text-2xl font-semibold mb-2">{repo.name}</h2>

              {/* Repo Description */}
              <p className="text-white/70 text-sm min-h-[50px]">
                {repo.description || "No description available."}
              </p>

              {/* Footer */}
              <div className="flex justify-between items-center mt-4">
                <span className="text-yellow-300">
                  ⭐ {repo.stargazers_count}
                </span>

                <a
                  href={repo.html_url}
                  target="_blank"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 
                             hover:opacity-80 text-white font-medium shadow-md"
                >
                  View Repo
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
