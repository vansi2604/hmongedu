"use client";

import { motion } from "framer-motion";
import { Languages, Code, Calculator, Globe, BookOpen, Music, Camera, Palette } from "lucide-react";

const categories = [
  { icon: <Languages size={32} />, name: "English", color: "bg-blue-50 text-blue-600", count: "120+ Khóa học" },
  { icon: <Code size={32} />, name: "Programming", color: "bg-indigo-50 text-indigo-600", count: "85+ Khóa học" },
  { icon: <Calculator size={32} />, name: "Math", color: "bg-amber-50 text-amber-600", count: "45+ Khóa học" },
  { icon: <Globe size={32} />, name: "Chinese", color: "bg-red-50 text-red-600", count: "60+ Khóa học" },
  { icon: <BookOpen size={32} />, name: "Kỹ năng mềm", color: "bg-green-50 text-green-600", count: "95+ Khóa học" },
  { icon: <Palette size={32} />, name: "Thiết kế", color: "bg-purple-50 text-purple-600", count: "40+ Khóa học" },
  { icon: <Music size={32} />, name: "Âm nhạc", color: "bg-pink-50 text-pink-600", count: "30+ Khóa học" },
  { icon: <Camera size={32} />, name: "Nhiếp ảnh", color: "bg-teal-50 text-teal-600", count: "25+ Khóa học" },
];

export function Categories() {
  return (
    <section id="categories" className="py-24 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4"
          >
            Ngành học nổi bật
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 max-w-2xl mx-auto"
          >
            Lựa chọn lĩnh vực bạn đam mê và bắt đầu hành trình chinh phục kiến thức mới ngay hôm nay.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer p-8 bg-zinc-50 border border-zinc-100 rounded-3xl text-center hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50 transition-all"
            >
              <div className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                {category.icon}
              </div>
              <h3 className="font-bold text-zinc-900 mb-1">{category.name}</h3>
              <p className="text-sm text-zinc-500">{category.count}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
