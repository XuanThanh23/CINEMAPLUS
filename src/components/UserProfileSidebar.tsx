import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Phone, Users, Lock, ChevronRight, Calendar, Ticket, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface UserProfileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
}

type ActiveSection = 'info' | 'history' | 'password';

export default function UserProfileSidebar({ isOpen, onClose, user, onLogout }: UserProfileSidebarProps) {
  const [activeSection, setActiveSection] = useState<ActiveSection>('info');
  const [fullUserData, setFullUserData] = useState<any>(null);
  const [bookingHistory, setBookingHistory] = useState<any[]>([]);
  const [passwordData, setPasswordData] = useState({ old: '', new: '', confirm: '' });
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && user) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const found = users.find((u: any) => u.email === user.email);
      
      setFullUserData((prev: any) => {
        if (JSON.stringify(prev) === JSON.stringify(found)) return prev;
        return found;
      });

      const history = JSON.parse(localStorage.getItem('bookingHistory') || '[]');
      const userHistory = history.filter((h: any) => h.userEmail === user.email);
      
      setBookingHistory((prev: any[]) => {
        if (JSON.stringify(prev) === JSON.stringify(userHistory)) return prev;
        return userHistory;
      });
      
      // Reset password state
      setPasswordData({ old: '', new: '', confirm: '' });
      setPasswordError(null);
      setPasswordSuccess(false);
      setActiveSection('info');
    }
  }, [isOpen, user]);

  const validatePassword = (password: string) => {
    const hasMinLength = password.length > 8;
    const startsWithUpper = /^[A-Z]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return hasMinLength && startsWithUpper && hasSpecial;
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(false);

    if (passwordData.old !== fullUserData.password) {
      setPasswordError('Mật khẩu cũ không chính xác');
      return;
    }

    if (!validatePassword(passwordData.new)) {
      setPasswordError('Mật khẩu mới phải > 8 kí tự, kí tự đầu viết hoa và chứa ít nhất 1 kí tự đặc biệt');
      return;
    }

    if (passwordData.new !== passwordData.confirm) {
      setPasswordError('Mật khẩu xác nhận không khớp');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map((u: any) => {
      if (u.email === user?.email) {
        return { ...u, password: passwordData.new };
      }
      return u;
    });

    localStorage.setItem('users', JSON.stringify(updatedUsers));
    setPasswordSuccess(true);
    setPasswordData({ old: '', new: '', confirm: '' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[200] cursor-pointer"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-zinc-950 z-[210] shadow-2xl border-l border-white/10 flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/10 flex items-center justify-between bg-zinc-900/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                  <User size={24} />
                </div>
                <div>
                  <h2 className="font-black text-xl tracking-tight uppercase italic">Tài khoản</h2>
                  <p className="text-xs text-gray-500 font-medium">{user?.name}</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex p-2 bg-white/5 m-4 rounded-2xl border border-white/5">
              <button 
                onClick={() => setActiveSection('info')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${activeSection === 'info' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:text-white'}`}
              >
                <User size={14} />
                Thông tin
              </button>
              <button 
                onClick={() => setActiveSection('history')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${activeSection === 'history' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:text-white'}`}
              >
                <Ticket size={14} />
                Lịch sử
              </button>
              <button 
                onClick={() => setActiveSection('password')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${activeSection === 'password' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-500 hover:text-white'}`}
              >
                <Lock size={14} />
                Bảo mật
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {activeSection === 'info' && fullUserData && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Họ và Tên</label>
                      <div className="flex items-center gap-3 text-white font-medium">
                        <User size={16} className="text-primary" />
                        {fullUserData.name}
                      </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Email</label>
                      <div className="flex items-center gap-3 text-white font-medium">
                        <Mail size={16} className="text-primary" />
                        {fullUserData.email}
                      </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Số điện thoại</label>
                      <div className="flex items-center gap-3 text-white font-medium">
                        <Phone size={16} className="text-primary" />
                        {fullUserData.phone || 'Chưa cập nhật'}
                      </div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Giới tính</label>
                      <div className="flex items-center gap-3 text-white font-medium">
                        <Users size={16} className="text-primary" />
                        {fullUserData.gender || 'Chưa cập nhật'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'history' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {bookingHistory.length === 0 ? (
                    <div className="text-center py-20">
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-600">
                        <Ticket size={32} />
                      </div>
                      <p className="text-gray-500 font-medium">Bạn chưa có lịch sử mua vé</p>
                      <Link 
                        to="/" 
                        onClick={onClose}
                        className="text-primary text-sm font-bold mt-2 inline-block hover:underline"
                      >
                        Đặt vé ngay
                      </Link>
                    </div>
                  ) : (
                    bookingHistory.map((booking, index) => (
                      <Link 
                        key={index}
                        to={`/movie/${booking.movieId}`}
                        onClick={onClose}
                        className="block bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-bold text-white group-hover:text-primary transition-colors">{booking.movieTitle}</h4>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-1">
                              <Calendar size={12} />
                              {new Date(booking.paymentDate).toLocaleString('vi-VN')}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-primary font-black">{booking.finalTotal.toLocaleString()}đ</div>
                            <div className="text-[8px] text-gray-500 uppercase font-bold">{booking.paymentMethod}</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                          <div className="flex gap-1">
                            {booking.seats.map((s: any) => (
                              <span key={s.index} className="px-2 py-0.5 bg-white/5 rounded text-[8px] font-bold text-gray-400">S{s.index + 1}</span>
                            ))}
                          </div>
                          <div className="flex items-center gap-1 text-[10px] font-bold text-primary">
                            Mua lại
                            <ArrowRight size={12} />
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </motion.div>
              )}

              {activeSection === 'password' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <form onSubmit={handleChangePassword} className="space-y-4">
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="password" 
                        placeholder="Mật khẩu hiện tại"
                        required
                        value={passwordData.old}
                        onChange={(e) => setPasswordData({ ...passwordData, old: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="password" 
                        placeholder="Mật khẩu mới"
                        required
                        value={passwordData.new}
                        onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                      />
                    </div>
                    <div className="relative">
                      <CheckCircle2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input 
                        type="password" 
                        placeholder="Xác nhận mật khẩu mới"
                        required
                        value={passwordData.confirm}
                        onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                      />
                    </div>

                    {passwordError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-500 text-[10px] font-bold">
                        <AlertCircle size={14} />
                        {passwordError}
                      </div>
                    )}

                    {passwordSuccess && (
                      <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-2 text-green-500 text-[10px] font-bold">
                        <CheckCircle2 size={14} />
                        Đổi mật khẩu thành công
                      </div>
                    )}

                    <button className="btn w-full py-3.5 text-sm font-bold mt-4">
                      Xác nhận đổi mật khẩu
                    </button>
                  </form>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/10 bg-zinc-900/50">
              <button 
                onClick={onLogout}
                className="w-full py-4 bg-white/5 hover:bg-red-500/10 hover:text-red-500 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 border border-white/5"
              >
                <Lock size={18} />
                Đăng xuất khỏi thiết bị
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
