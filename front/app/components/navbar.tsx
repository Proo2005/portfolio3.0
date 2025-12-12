// components/Navbar.tsx
export default function Navbar() {
  return (
    <div className="
      fixed top-4 left-1/2 transform -translate-x-1/2 
      w-[90%] md:w-[80%] px-6 py-3 
      bg-white/10 backdrop-blur-xl border border-white/20 
      rounded-2xl shadow-xl flex justify-between items-center
      z-50
    ">
      <h1 className="text-white text-xl font-semibold">MyPortfolio</h1>

      <div className="flex gap-6 text-white/80 font-medium">
        <a href="/" className="hover:text-cyan-300">Home</a>
        <a href="/projects" className="hover:text-cyan-300">Projects</a>
        <a href="/about" className="hover:text-cyan-300">About</a>
        <a href="/contact" className="hover:text-cyan-300">Contact</a>
        <a href="/admin" className="hover:text-cyan-300">Admin</a>
      </div>
    </div>
  );
}
