// app/layout.tsx
import "./globals.css";
import Navbar from "./components/navbar";

export const metadata = {
  title: "My Portfolio",
  description: "Portfolio Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-[#1F1F2E] to-[#2F3C5A] text-white">
        <Navbar />
        <main className="pt-20">{children}</main> {/* pt-20 to offset fixed navbar */}
      </body>
    </html>
  );
}
