import { GraduationCap, Mail, Phone, MapPin, Globe, Info, MessageCircle, Share2 } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 pt-20 pb-10">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <GraduationCap size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                HmongEdu
              </span>
            </Link>
            <p className="mb-6 leading-relaxed max-w-sm">
              Nền tảng học tập trực tuyến hàng đầu, mang tri thức đến mọi người, kiến tạo tương lai vững bền.
            </p>
            <div className="flex gap-4">
              {[Globe, Info, MessageCircle, Share2].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Khám phá</h4>
            <ul className="space-y-4">
              {["Về chúng tôi", "Tất cả khóa học", "Giảng viên", "Tin tức", "Sự kiện"].map((link) => (
                <li key={link}>
                  <Link href="#" className="hover:text-indigo-400 transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-6">Hỗ trợ</h4>
            <ul className="space-y-4">
              {["Trung tâm trợ giúp", "Điều khoản dịch vụ", "Chính sách bảo mật", "Liên hệ", "Câu hỏi thường gặp"].map((link) => (
                <li key={link}>
                  <Link href="#" className="hover:text-indigo-400 transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Liên hệ</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={20} className="text-indigo-500 shrink-0" />
                <span>123 Đường Tri Thức, Quận Cầu Giấy, Hà Nội</span>
              </li>
              <li className="flex gap-3">
                <Phone size={20} className="text-indigo-500 shrink-0" />
                <span>+84 123 456 789</span>
              </li>
              <li className="flex gap-3">
                <Mail size={20} className="text-indigo-500 shrink-0" />
                <span>contact@hmongedu.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 text-center text-sm">
          <p>© {new Date().getFullYear()} HmongEdu. Tất cả quyền được bảo lưu.</p>
          <p>Sản phẩm vẫn đang trong quá trình phát triển thử nghiệm và demo</p>
        </div>
      </div>
    </footer>
  );
}
