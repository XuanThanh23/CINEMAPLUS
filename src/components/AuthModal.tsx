import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Facebook, Chrome as Google, Twitter, X, Check, Phone, Users, AlertCircle } from 'lucide-react';

interface UserData {
  name: string;
  email: string;
  password?: string;
  phone?: string;
  gender?: string;
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: { name: string; email: string }) => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    gender: 'Nam'
  });

  const [socialModal, setSocialModal] = useState<{
    visible: boolean;
    provider: 'Facebook' | 'Google' | 'Twitter' | null;
    isSocialLoggedIn: boolean;
    tempName: string;
  }>({ visible: false, provider: null, isSocialLoggedIn: false, tempName: '' });

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setFormData({ name: '', email: '', password: '', phone: '', gender: 'Nam' });
    }
  }, [isOpen]);

  useEffect(() => {
    setError(null);
  }, [isLogin]);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) => /^(0[3|5|7|8|9])[0-9]{8}$/.test(phone);
  const validatePassword = (password: string) => {
    const hasMinLength = password.length > 8;
    const startsWithUpper = /^[A-Z]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return hasMinLength && startsWithUpper && hasSpecial;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const users: UserData[] = JSON.parse(localStorage.getItem('users') || '[]');

    if (isLogin) {
      const user = users.find(u => u.email === formData.email || u.phone === formData.email);
      if (!user) {
        setError('Tài khoản không tồn tại');
        return;
      }
      if (user.password !== formData.password) {
        setError('Tài khoản hoặc mật khẩu không đúng, vui lòng thử lại');
        return;
      }
      
      const loggedUser = { name: user.name, email: user.email, phone: user.phone };
      localStorage.setItem('user', JSON.stringify(loggedUser));
      onSuccess(loggedUser);
      onClose();
    } else {
      if (!formData.name.trim()) { setError('Vui lòng nhập họ và tên'); return; }
      if (!validateEmail(formData.email)) { setError('Email không đúng định dạng'); return; }
      if (!validatePhone(formData.phone)) { setError('Số điện thoại không hợp lệ'); return; }
      if (!validatePassword(formData.password)) { setError('Mật khẩu phải > 8 kí tự, kí tự đầu viết hoa và chứa ít nhất 1 kí tự đặc biệt'); return; }

      if (users.some(u => u.email === formData.email)) {
        setError('Email đã được đăng ký');
        return;
      }

      const newUser: UserData = { ...formData };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      const loggedUser = { name: newUser.name, email: newUser.email, phone: newUser.phone };
      localStorage.setItem('user', JSON.stringify(loggedUser));
      onSuccess(loggedUser);
      onClose();
    }
  };

  const handleSocialClick = (provider: 'Facebook' | 'Google' | 'Twitter') => {
    const randomLoggedIn = Math.random() > 0.5;
    setSocialModal({ visible: true, provider, isSocialLoggedIn: randomLoggedIn, tempName: '' });
  };

  const handleConfirmSocialLogin = () => {
    if (!socialModal.tempName.trim()) {
      setError('Vui lòng nhập họ và tên để tiếp tục');
      return;
    }

    const userData = { 
      name: socialModal.tempName, 
      email: `${socialModal.provider?.toLowerCase()}@example.com` 
    };
    
    const users: UserData[] = JSON.parse(localStorage.getItem('users') || '[]');
    if (!users.some(u => u.email === userData.email)) {
      users.push(userData);
      localStorage.setItem('users', JSON.stringify(users));
    }

    localStorage.setItem('user', JSON.stringify(userData));
    onSuccess(userData);
    setSocialModal({ ...socialModal, visible: false });
    onClose();
  };

  const handleGoToSocialLogin = () => {
    const urls = {
      Facebook: 'https://www.facebook.com/login',
      Google: 'https://accounts.google.com/signin',
      Twitter: 'https://twitter.com/login'
    };
    window.open(urls[socialModal.provider!], '_blank');
    setSocialModal({ ...socialModal, isSocialLoggedIn: true });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] grid place-items-center p-4 sm:p-6 overflow-y-auto">
          {/* Main Overlay - Click to close */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl cursor-pointer"
          />
          
          {/* Modal Content - Centered */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-zinc-900 p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl z-10 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors z-20"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8">
              <h1 className="text-3xl font-black mb-2 tracking-tighter uppercase italic">
                CINEMA <span className="text-primary">PLUS</span>
              </h1>
              <h2 className="text-xl font-bold mb-1 tracking-tight">
                {isLogin ? 'Chào mừng trở lại' : 'Tạo tài khoản mới'}
              </h2>
              <p className="text-gray-400 text-xs">
                {isLogin ? 'Đăng nhập để tiếp tục trải nghiệm điện ảnh' : 'Tham gia cùng chúng tôi ngay hôm nay'}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 text-sm font-medium"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="text" 
                      placeholder="Họ và tên"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="tel" 
                      placeholder="Số điện thoại"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <select 
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all appearance-none text-sm"
                    >
                      <option value="Nam" className="bg-zinc-900">Nam</option>
                      <option value="Nữ" className="bg-zinc-900">Nữ</option>
                    </select>
                  </div>
                </>
              )}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="email" 
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="password" 
                  placeholder="Mật khẩu"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                />
              </div>

              <button className="btn w-full py-3.5 text-base group mt-4">
                {isLogin ? 'Đăng nhập' : 'Đăng ký'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-zinc-900 px-4 text-gray-500 font-bold tracking-widest">Hoặc đăng nhập bằng</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button 
                onClick={() => handleSocialClick('Facebook')}
                className="flex items-center justify-center p-3.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-[#1877F2]/10 hover:border-[#1877F2]/50 transition-all text-gray-400 hover:text-[#1877F2]"
              >
                <Facebook size={20} />
              </button>
              <button 
                onClick={() => handleSocialClick('Google')}
                className="flex items-center justify-center p-3.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-[#EA4335]/10 hover:border-[#EA4335]/50 transition-all text-gray-400 hover:text-[#EA4335]"
              >
                <Google size={20} />
              </button>
              <button 
                onClick={() => handleSocialClick('Twitter')}
                className="flex items-center justify-center p-3.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-[#1DA1F2]/10 hover:border-[#1DA1F2]/50 transition-all text-gray-400 hover:text-[#1DA1F2]"
              >
                <Twitter size={20} />
              </button>
            </div>

            <div className="mt-8 text-center text-xs">
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-gray-400 hover:text-primary transition-colors font-medium"
              >
                {isLogin ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}
              </button>
            </div>

            {/* Social Login Name Input Modal */}
            <AnimatePresence>
              {socialModal.visible && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSocialModal({ ...socialModal, visible: false })}
                    className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
                  />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative bg-zinc-900 border border-white/10 p-8 rounded-[2.5rem] shadow-2xl max-w-sm w-full text-center z-10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                      {socialModal.provider === 'Facebook' && <Facebook size={32} />}
                      {socialModal.provider === 'Google' && <Google size={32} />}
                      {socialModal.provider === 'Twitter' && <Twitter size={32} />}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">
                      {socialModal.isSocialLoggedIn ? `Kết nối với ${socialModal.provider}` : `Đăng nhập ${socialModal.provider}`}
                    </h3>
                    
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                      {socialModal.isSocialLoggedIn 
                        ? `Vui lòng nhập Họ và Tên của bạn để hoàn tất đăng nhập bằng ${socialModal.provider}.`
                        : `Vui lòng đăng nhập vào tài khoản ${socialModal.provider} của bạn để tiếp tục.`}
                    </p>

                    {socialModal.isSocialLoggedIn && (
                      <div className="mb-6 text-left">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-4">Họ và Tên</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <input 
                            type="text" 
                            placeholder="Nhập họ và tên của bạn"
                            value={socialModal.tempName}
                            onChange={(e) => setSocialModal({ ...socialModal, tempName: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-10 py-3.5 focus:outline-none focus:border-primary transition-all text-sm"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => setSocialModal({ ...socialModal, visible: false })}
                        className="px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all text-sm"
                      >
                        Hủy
                      </button>
                      <button 
                        onClick={socialModal.isSocialLoggedIn ? handleConfirmSocialLogin : handleGoToSocialLogin}
                        className="px-4 py-3 bg-primary hover:bg-primary/90 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        <Check size={16} />
                        {socialModal.isSocialLoggedIn ? 'Hoàn tất' : 'Đăng nhập'}
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
