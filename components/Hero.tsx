"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Mic } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-50 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-indigo-600 uppercase bg-indigo-50 rounded-full">
            Nền tảng học tập trực tuyến hàng đầu
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-900 mb-8 max-w-4xl mx-auto leading-[1.1]">
            Học tập hôm nay — <br />
            <span className="text-indigo-600">Xây dựng tương lai</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Khám phá hàng ngàn khóa học chất lượng từ các chuyên gia. 
            Phát triển kỹ năng của bạn và mở khóa những cơ hội nghề nghiệp mới ngay từ bây giờ.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/english/reading/paragraph" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 group text-center">
              Luyện đọc đoạn văn
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/english/speech-teech" className="w-full sm:w-auto px-8 py-4 bg-white text-zinc-700 font-semibold rounded-xl border border-zinc-200 hover:bg-zinc-50 transition-all flex items-center justify-center gap-2 text-center">
              <Mic size={20} className="text-indigo-600 animate-pulse" />
              Luyện phát âm AI
            </Link>
          </div>
        </motion.div>

        {/* Stats placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-zinc-100 pt-12"
        >
          {[
            { label: "Học viên", value: "10,000+" },
            { label: "Khóa học", value: "500+" },
            { label: "Giảng viên", value: "100+" },
            { label: "Đánh giá", value: "4.9/5" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl md:text-3xl font-bold text-zinc-900 mb-1">{stat.value}</div>
              <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
