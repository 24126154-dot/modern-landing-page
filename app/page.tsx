import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer"; // <-- Thêm dòng import Footer

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
      <Navbar />
      <Hero />
      <Features />
      {/* Đã thêm Footer vào trang */}
      <Footer /> 
    </main>
  );
}