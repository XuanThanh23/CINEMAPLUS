import React, { useState } from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Clapperboard, X, Check, MessageSquare, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [popup, setPopup] = useState<{ type: 'phone' | 'email'; visible: boolean }>({ type: 'phone', visible: false });

  const handlePhoneClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setPopup({ type: 'phone', visible: true });
  };

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setPopup({ type: 'email', visible: true });
  };

  const confirmAction = () => {
    if (popup.type === 'phone') {
      window.location.href = 'tel:0366031000';
    } else {
      window.open('https://mail.google.com/mail/?view=cm&fs=1&to=CinemaPlusSupport@gmail.com', '_blank');
    }
    setPopup({ ...popup, visible: false });
  };

  return (
    <footer className="bg-bg border-t border-white/5 pt-20 pb-10 relative">
      <AnimatePresence>
        {popup.visible && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPopup({ ...popup, visible: false })}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-zinc-900 border border-white/10 p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                {popup.type === 'phone' ? <PhoneCall size={32} /> : <MessageSquare size={32} />}
              </div>
              <h3 className="text-xl font-bold mb-2">
                {popup.type === 'phone' ? 'Xác nhận cuộc gọi' : 'Xác nhận gửi email'}
              </h3>
              <p className="text-gray-400 mb-8">
                {popup.type === 'phone' 
                  ? 'Bạn có muốn gọi tới số 0366031000 không?' 
                  : 'Bạn có muốn nhắn tới email CinemaPlusSupport@gmail.com không?'}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setPopup({ ...popup, visible: false })}
                  className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all"
                >
                  {popup.type === 'phone' ? 'Không' : 'Không'}
                </button>
                <button 
                  onClick={confirmAction}
                  className="px-6 py-3 bg-primary hover:bg-primary/90 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Check size={18} />
                  {popup.type === 'phone' ? 'Gọi' : 'Có'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                <Clapperboard size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                CINEMA <span className="text-primary">PLUS</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Trải nghiệm điện ảnh đỉnh cao với rạp chiếu phim hiện đại, âm thanh sống động và dịch vụ chuyên nghiệp hàng đầu tại Hà Nội.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, url: 'https://facebook.com/cinemaplus' },
                { Icon: Instagram, url: 'https://instagram.com/cinemaplus' },
                { Icon: Twitter, url: 'https://twitter.com/cinemaplus' },
                { Icon: Youtube, url: 'https://youtube.com/cinemaplus' }
              ].map(({ Icon, url }, i) => (
                <a 
                  key={i} 
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all border border-white/5"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Liên kết nhanh</h3>
            <ul className="space-y-4">
              {[
                { name: 'Phim đang chiếu', path: '/' },
                { name: 'Phim sắp ra mắt', path: '/' },
                { name: 'Lịch chiếu', path: '/showtimes' },
                { name: 'Khuyến mãi', path: '/promotions' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Hỗ trợ khách hàng</h3>
            <ul className="space-y-4">
              {[
                { name: 'Câu hỏi thường gặp', path: '/news/5' },
                { name: 'Điều khoản sử dụng', path: '/news/2' },
                { name: 'Chính sách bảo mật', path: '/news/3' },
                { name: 'Chính sách hoàn vé', path: '/news/4' },
                { name: 'Liên hệ quảng cáo', path: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Thông tin liên hệ</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-primary shrink-0" />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=426+Tây+Sơn+Kim+Liên+Hà+Nội" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  426 Tây Sơn, Kim Liên, TP. Hà Nội
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="text-primary shrink-0" />
                <button 
                  onClick={handlePhoneClick}
                  className="hover:text-primary transition-colors"
                >
                  0366031000 (8:00 - 22:00)
                </button>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="text-primary shrink-0" />
                <button 
                  onClick={handleEmailClick}
                  className="hover:text-primary transition-colors"
                >
                  CinemaPlusSupport@gmail.com
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs">
            © 2026 CINEMA PLUS. All rights reserved. Designed by AI Studio.
          </p>
          <div className="flex gap-8">
            <img src="https://web.archive.org/web/20210126044733im_/https://www.cgv.vn/skin/frontend/cgv/default/images/cong-thuong.png" alt="BCT" className="h-8 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
