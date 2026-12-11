import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Categories } from "@/components/Categories";
import { Courses } from "@/components/Courses";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <Navbar />
      
      <main className="flex-grow w-full">
        <Hero />
        <About />
        <Categories />
        <Courses />
        
        {/* Final CTA Section */}
        <section className="py-24 bg-indigo-600 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="w-full px-4 sm:px-6 lg:px-10 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
              Bắt đầu hành trình học tập ngay hôm nay
            </h2>
            <p className="text-indigo-100 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              Tham gia cùng hàng ngàn học viên khác và mở khóa tiềm năng của bạn với HmongEdu.
            </p>
            <button className="px-10 py-5 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all shadow-xl flex items-center justify-center gap-2 mx-auto group">
              Bắt đầu học miễn phí
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
