"use client";
import { Rocket, Facebook, Twitter, Instagram, Github, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 pt-16 pb-8 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Lưới 4 cột (Mobile: 1 cột, Tablet/Desktop: 4 cột) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Cột 1: Logo & Mô tả */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer">
              <Rocket className="text-indigo-600 dark:text-indigo-400" size={28} />
              <span className="font-bold text-xl text-gray-900 dark:text-white">NextGen</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Giải pháp xây dựng Landing Page tuyệt đỉnh, giúp bạn tăng tỷ lệ chuyển đổi nhanh chóng mà không cần code phức tạp.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-6">Liên kết nhanh</h3>
            <ul className="space-y-3">
              {['Trang chủ', 'Tính năng', 'Khách hàng', 'Bảng giá', 'Liên hệ'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Mạng xã hội */}
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-6">Mạng xã hội</h3>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:text-indigo-600 hover:border-indigo-600 dark:hover:text-indigo-400 dark:hover:border-indigo-400 hover:-translate-y-1 transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:text-indigo-600 hover:border-indigo-600 dark:hover:text-indigo-400 dark:hover:border-indigo-400 hover:-translate-y-1 transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:text-indigo-600 hover:border-indigo-600 dark:hover:text-indigo-400 dark:hover:border-indigo-400 hover:-translate-y-1 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-full text-gray-600 dark:text-gray-400 hover:text-indigo-600 hover:border-indigo-600 dark:hover:text-indigo-400 dark:hover:border-indigo-400 hover:-translate-y-1 transition-all">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Cột 4: Đăng ký nhận tin */}
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-6">Nhận bản tin</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
              Đăng ký email để nhận những mẹo tối ưu website mới nhất từ chúng tôi.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email của bạn..." 
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-sm"
                required
              />
              <button 
                type="submit" 
                className="bg-indigo-600 text-white p-2.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-md hover:shadow-indigo-500/30 flex items-center justify-center"
                aria-label="Gửi email"
              >
                <Send size={20} />
              </button>
            </form>
          </div>

        </div>

        {/* Dòng Copyright cuối cùng */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            © {new Date().getFullYear()} NextGen. Đã đăng ký bản quyền.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-500">
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Điều khoản dịch vụ</a>
          </div>
        </div>

      </div>
    </footer>
  );
}