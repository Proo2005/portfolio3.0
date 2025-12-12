import Navbar from "./components/navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white relative">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE TEXT */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Hi, I’m <span className="text-cyan-300">Your Name</span>
            <br />A Developer Who Builds
            <span className="text-indigo-300"> Smart & Modern</span> Experiences.
          </h1>

          <p className="text-lg text-white/80 max-w-md">
            I create full-stack applications with elegant UI,
            scalable backend logic, and a passion for clean design.
          </p>

          <button className="
            px-6 py-3 rounded-xl font-semibold text-white 
            bg-gradient-to-r from-indigo-500 to-cyan-400 
            shadow-lg hover:opacity-90
          ">
            <a href="/projects" className="hover:text-cyan-300">Projects</a>
          </button>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full 
                  bg-gradient-to-br from-purple-700 to-black 
                  p-1 shadow-[0_0_25px_rgba(255,255,255,0.2)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20">
              <img
                src="https://avatars.githubusercontent.com/u/124602243?v=4"
                alt="My Photo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
