"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Users, Trophy, BookOpen } from "lucide-react";

const features = [
  {
    icon: <Users className="text-indigo-600" size={24} />,
    title: "Cộng đồng học tập",
    description: "Kết nối với hàng ngàn học viên và chuyên gia trên toàn thế giới.",
  },
  {
    icon: <BookOpen className="text-indigo-600" size={24} />,
    title: "Nội dung chất lượng",
    description: "Các khóa học được biên soạn kỹ lưỡng bởi những giảng viên hàng đầu.",
  },
  {
    icon: <Trophy className="text-indigo-600" size={24} />,
    title: "Chứng chỉ uy tín",
    description: "Nhận chứng chỉ hoàn thành khóa học có giá trị quốc tế.",
  },
  {
    icon: <CheckCircle2 className="text-indigo-600" size={24} />,
    title: "Học tập linh hoạt",
    description: "Học mọi lúc, mọi nơi trên mọi thiết bị với lộ trình cá nhân hóa.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-zinc-50">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">
                Về HmongEdu
              </h2>
              <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
                HmongEdu không chỉ là một nền tảng học tập trực tuyến, mà còn là một sứ mệnh mang tri thức đến mọi nhà. 
                Chúng tôi tin rằng giáo dục là chìa khóa để thay đổi tương lai và xây dựng một cộng đồng vững mạnh.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-zinc-100">
                    <div className="shrink-0">{feature.icon}</div>
                    <div>
                      <h3 className="font-bold text-zinc-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-zinc-500 leading-snug">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Visual Content */}
          <div className="flex-1 w-full relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square max-w-md mx-auto"
            >
              <div className="absolute inset-0 bg-indigo-600 rounded-[2rem] rotate-6 opacity-10" />
              <div className="absolute inset-0 bg-indigo-600 rounded-[2rem] -rotate-3 overflow-hidden shadow-2xl">
                {/* Placeholder for an actual image */}
                <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white p-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-4 italic">HmongEdu</div>
                    <div className="text-xl opacity-80 uppercase tracking-widest font-medium">Hành trình tri thức</div>
                  </div>
                </div>
              </div>
              
              {/* Floating element */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-zinc-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <Trophy size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500 font-medium">Đối tác tin cậy</div>
                    <div className="text-lg font-bold text-zinc-900">50+ Tổ chức</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
