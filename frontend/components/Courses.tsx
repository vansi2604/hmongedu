"use client";

import { motion } from "framer-motion";
import { Star, Clock, Users, ChevronRight } from "lucide-react";
import Link from "next/link";

const courses = [
  {
    title: "Tiếng Anh Giao Tiếp Cơ Bản cho Người Mới",
    instructor: "Alex Johnson",
    rating: 4.8,
    reviews: 1240,
    price: "499,000đ",
    duration: "20 giờ",
    students: "5,000+",
    image: "bg-blue-100",
    tag: "English",
  },
  {
    title: "Lập trình Web với React & Next.js 15",
    instructor: "Sarah Chen",
    rating: 4.9,
    reviews: 850,
    price: "899,000đ",
    duration: "45 giờ",
    students: "2,300+",
    image: "bg-indigo-100",
    tag: "Programming",
  },
  {
    title: "Toán Học Tư Duy: Giải Quyết Vấn Đề",
    instructor: "Dr. Robert Smith",
    rating: 4.7,
    reviews: 620,
    price: "350,000đ",
    duration: "15 giờ",
    students: "1,200+",
    image: "bg-amber-100",
    tag: "Math",
  },
  {
    title: "Tiếng Trung cho Doanh Nhân",
    instructor: "Li Wei",
    rating: 4.8,
    reviews: 430,
    price: "750,000đ",
    duration: "30 giờ",
    students: "800+",
    image: "bg-red-100",
    tag: "Chinese",
  },
];

export function Courses() {
  return (
    <section id="courses" className="py-24 bg-zinc-50">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4"
            >
              Khóa học nổi bật
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-zinc-600"
            >
              Những khóa học được yêu thích nhất bởi cộng đồng HmongEdu.
            </motion.p>
          </div>
          <Link href="/courses" className="hidden md:flex items-center gap-1 text-indigo-600 font-semibold hover:gap-2 transition-all">
            Xem tất cả <ChevronRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl border border-zinc-100 overflow-hidden hover:shadow-2xl hover:shadow-zinc-200/50 transition-all flex flex-col h-full"
            >
              {/* Card Image Placeholder */}
              <div className={`aspect-video w-full ${course.image} flex items-center justify-center`}>
                <span className="text-zinc-400 font-medium">{course.tag} Placeholder</span>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-md">
                    {course.tag}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-xs font-bold">{course.rating}</span>
                  </div>
                </div>
                
                <h3 className="font-bold text-zinc-900 mb-2 line-clamp-2 hover:text-indigo-600 transition-colors">
                  <Link href="#">{course.title}</Link>
                </h3>
                
                <p className="text-sm text-zinc-500 mb-4">bởi {course.instructor}</p>
                
                <div className="grid grid-cols-2 gap-4 mt-auto pt-4 border-t border-zinc-50 text-zinc-500">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Clock size={14} />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Users size={14} />
                    {course.students}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-6">
                  <span className="text-lg font-bold text-zinc-900">{course.price}</span>
                  <button className="p-2 bg-zinc-100 hover:bg-indigo-600 hover:text-white rounded-xl transition-all">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link href="/courses" className="inline-flex items-center gap-1 text-indigo-600 font-semibold">
            Xem tất cả <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
