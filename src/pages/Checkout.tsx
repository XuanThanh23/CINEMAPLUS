import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { movies, promoCodes, combos } from '../data';
import { ShieldCheck, ChevronLeft, CheckCircle2, Ticket as TicketIcon, Tag, Popcorn, QrCode, Smartphone, Wallet, CreditCard as CardIcon, Clock, AlertCircle, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type PaymentMethod = 'momo' | 'zalopay' | 'qr' | 'direct';

export default function Checkout() {
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [isApplied, setIsApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('momo');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showMomoModal, setShowMomoModal] = useState(false);
  const [showZalopayModal, setShowZalopayModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isExpired, setIsExpired] = useState(false);
  const [guestInfo, setGuestInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  const validatePhone = (phone: string) => /^[0-9]{10}$/.test(phone);
  const isGuestInfoValid = user || (guestInfo.name.trim() !== '' && validatePhone(guestInfo.phone));

  const handleTimeout = () => {
    if (booking) {
      const bookingTime = booking.time || '19:00';
      const pendingKey = `pendingSeats_${booking.movieId}_${bookingTime}`;
      const currentPending = JSON.parse(localStorage.getItem(pendingKey) || '[]');
      const newPending = currentPending.filter((idx: number) => !booking.seats.some((s: any) => s.index === idx));
      localStorage.setItem(pendingKey, JSON.stringify(newPending));
      localStorage.removeItem(`checkoutExpiry_${booking.movieId}`);
    }
    localStorage.removeItem('currentBooking');
    setIsExpired(true);
  };

  useEffect(() => {
    if (isExpired) return;
    const saved = localStorage.getItem('currentBooking');
    if (saved) {
      const bookingData = JSON.parse(saved);
      setBooking(bookingData);

      // Initialize or resume timer for this specific movie
      const now = Date.now();
      const expiryKey = `checkoutExpiry_${bookingData.movieId}`;
      let expiry = localStorage.getItem(expiryKey);
      
      if (!expiry) {
        expiry = (now + 10 * 60 * 1000).toString();
        localStorage.setItem(expiryKey, expiry);
      }
      
      const remaining = Math.max(0, Math.floor((parseInt(expiry) - now) / 1000));
      setTimeLeft(remaining);

      if (remaining <= 0) {
        handleTimeout();
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  useEffect(() => {
    if (timeLeft === null) return;
    if (timeLeft <= 0) {
      handleTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!booking || timeLeft === null) return null;

  const movie = movies.find(m => m.id === booking.movieId);

  const applyPromo = () => {
    const found = promoCodes.find(p => p.code === promoCode.toUpperCase());
    if (found) {
      setDiscount(found.discount);
      setPromoError('');
      setIsApplied(true);
    } else {
      setPromoError('Mã khuyến mãi không hợp lệ');
      setDiscount(0);
      setIsApplied(false);
    }
  };

  const finalTotal = booking.total * (1 - discount);

  const completeBooking = () => {
    const methodNames: Record<PaymentMethod, string> = {
      momo: 'Ví MoMo',
      zalopay: 'Ví ZaloPay',
      qr: 'Thanh toán bằng QR',
      direct: 'Thanh toán trực tiếp tại rạp'
    };

    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const finalBooking = {
      ...booking,
      userEmail: user?.email || guestInfo.email,
      userName: user?.name || guestInfo.name,
      userPhone: user?.phone || guestInfo.phone,
      discount: booking.total * discount,
      finalTotal,
      promoCode: isApplied ? promoCode.toUpperCase() : undefined,
      paymentMethod: methodNames[paymentMethod],
      paymentDate: new Date().toISOString(),
      instruction: paymentMethod === 'direct' ? 'Vui lòng đưa mã này cho nhân viên và thanh toán số tiền đó.' : undefined
    };
    
    // Save to taken seats
    const bookingTime = booking.time || '19:00';
    const takenKey = `takenSeats_${booking.movieId}_${bookingTime}`;
    const pendingKey = `pendingSeats_${booking.movieId}_${bookingTime}`;
    const currentTaken = JSON.parse(localStorage.getItem(takenKey) || '[]');
    const newTakenIndices = booking.seats.map((s: any) => s.index);
    localStorage.setItem(takenKey, JSON.stringify([...currentTaken, ...newTakenIndices]));

    // Remove from pending
    const currentPending = JSON.parse(localStorage.getItem(pendingKey) || '[]');
    const newPending = currentPending.filter((idx: number) => !newTakenIndices.includes(idx));
    localStorage.setItem(pendingKey, JSON.stringify(newPending));
    
    // Save current booking with discount
    localStorage.setItem('currentBooking', JSON.stringify(finalBooking));
    localStorage.removeItem(`checkoutExpiry_${booking.movieId}`);
    
    // Save to history
    const history = JSON.parse(localStorage.getItem('bookingHistory') || '[]');
    localStorage.setItem('bookingHistory', JSON.stringify([finalBooking, ...history]));
    
    const contactMethod = (user?.email || guestInfo.email) ? 'email' : 'số điện thoại';
    alert(`Chúng tôi đã gửi xác nhận đặt vé về ${contactMethod} của bạn.`);
    
    navigate('/success');
  };

  const handlePay = () => {
    if (!isGuestInfoValid) {
      if (!user) {
        if (guestInfo.name.trim() === '') {
          alert('Vui lòng nhập Họ tên để tiếp tục.');
          return;
        }
        if (!validatePhone(guestInfo.phone)) {
          alert('Số điện thoại không hợp lệ. Vui lòng nhập đủ 10 chữ số.');
          return;
        }
      }
      alert('Vui lòng nhập đầy đủ thông tin để tiếp tục thanh toán.');
      return;
    }

    if (paymentMethod === 'momo') {
      setShowMomoModal(true);
      return;
    }

    if (paymentMethod === 'zalopay') {
      setShowZalopayModal(true);
      return;
    }

    if (paymentMethod === 'qr') {
      setShowQrModal(true);
      return;
    }

    setIsProcessing(true);
    // Direct payment
    setTimeout(() => {
      completeBooking();
    }, 1500);
  };

  return (
    <div className="pb-20">
      <div className="container-custom max-w-4xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Quay lại
          </button>

          <div className="flex items-center gap-3 md:gap-4 bg-primary/10 border border-primary/20 px-4 md:px-6 py-2 md:py-3 rounded-2xl">
            <div className="flex items-center gap-2 text-primary">
              <Clock className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
              <span className="text-xs md:text-sm font-bold uppercase tracking-wider">Thời gian còn lại:</span>
            </div>
            <span className={`text-xl md:text-2xl font-mono font-bold ${timeLeft < 60 ? 'text-red-500 animate-bounce' : 'text-white'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-3 space-y-8"
          >
            <div className="bg-white/5 p-5 md:p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 text-green-500 mb-6 md:mb-8">
                <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" />
                <h2 className="text-xl md:text-2xl font-bold text-white">Thanh toán an toàn</h2>
              </div>

              <div className="space-y-6 md:space-y-8">
                <div className="pb-6 md:pb-8 border-b border-white/10">
                  <h3 className="text-base md:text-lg font-bold mb-4 flex items-center gap-2">
                    <TicketIcon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                    Chi tiết vé
                  </h3>
                  <div className="flex gap-4 md:gap-6">
                    <img src={movie?.poster} alt={movie?.title} className="w-20 h-30 md:w-24 md:h-36 object-cover rounded-xl" />
                    <div>
                      <h4 className="font-bold text-lg md:text-xl mb-1">{movie?.title}</h4>
                      <p className="text-gray-400 text-xs md:text-sm mb-3 md:mb-4">{movie?.category} • {movie?.duration}</p>
                      <div className="flex flex-wrap gap-2">
                        {booking.seats.map((s: any) => (
                          <div key={s.index} className="flex flex-col items-center bg-white/10 rounded-lg px-2 md:px-3 py-1 border border-white/5">
                            <span className="text-xs font-bold">S{s.index + 1}</span>
                            <span className="text-[8px] md:text-[10px] text-gray-500 uppercase">{s.type}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pb-6 md:pb-8 border-b border-white/10">
                  <h3 className="text-base md:text-lg font-bold mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                    Thông tin phòng
                  </h3>
                  <div className="bg-white/5 p-3 md:p-4 rounded-2xl border border-white/5 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-white text-sm md:text-base">Phòng: {booking.roomType === 'gold' ? 'Gold Class' : 'Phòng Thường'}</p>
                      <p className="text-xs text-gray-400">Hệ thống âm thanh & màn hình tiêu chuẩn quốc tế</p>
                    </div>
                    <div className={`px-2 md:px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      booking.roomType === 'gold' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-primary/20 text-primary'
                    }`}>
                      {booking.roomType}
                    </div>
                  </div>
                </div>

                {booking.combos && booking.combos.length > 0 && (
                  <div className="pb-6 md:pb-8 border-b border-white/10">
                    <h3 className="text-base md:text-lg font-bold mb-4 flex items-center gap-2">
                      <Popcorn className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                      Bỏng & Nước
                    </h3>
                    <div className="grid gap-3">
                      {booking.combos.map((item: any) => {
                        const combo = combos.find(c => c.id === item.comboId);
                        return (
                          <div key={item.comboId} className="flex justify-between items-center bg-white/5 p-3 md:p-4 rounded-2xl border border-white/5">
                            <div>
                              <p className="font-bold text-sm md:text-base">{combo?.name}</p>
                              <p className="text-xs text-gray-400">Số lượng: {item.quantity}</p>
                            </div>
                            <span className="font-bold text-primary text-sm md:text-base">
                              {((combo?.price || 0) * item.quantity).toLocaleString()}đ
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-base md:text-lg font-bold mb-4 flex items-center gap-2">
                    <Tag className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                    Mã khuyến mãi
                  </h3>
                  <div className="flex gap-2 md:gap-3">
                    <input 
                      type="text" 
                      placeholder="Nhập mã (VD: NEWUSER)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 md:px-4 py-2 md:py-3 text-sm md:text-base focus:outline-none focus:border-primary transition-all"
                    />
                    <button 
                      onClick={applyPromo}
                      className="px-4 md:px-6 py-2 md:py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-sm md:text-base transition-all"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {promoError && <p className="text-red-500 text-xs mt-2 ml-1">{promoError}</p>}
                  {isApplied && <p className="text-green-500 text-xs mt-2 ml-1">Đã áp dụng giảm giá {(discount * 100)}%</p>}
                </div>

                <div className="pt-6 md:pt-8 border-t border-white/10">
                  <h3 className="text-base md:text-lg font-bold mb-6 flex items-center gap-2">
                    <User className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                    Thông tin khách hàng
                  </h3>
                  {user ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/5 p-4 md:p-6 rounded-2xl border border-white/5">
                      <div className="space-y-1">
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Họ và tên</p>
                        <p className="font-bold text-white text-sm md:text-base">{user.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Số điện thoại</p>
                        <p className="font-bold text-white text-sm md:text-base">{user.phone || 'Chưa cập nhật'}</p>
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Email</p>
                        <p className="font-bold text-white text-sm md:text-base">{user.email}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider ml-1">Họ và tên *</label>
                        <input 
                          type="text" 
                          placeholder="Nhập họ và tên"
                          value={guestInfo.name}
                          onChange={(e) => setGuestInfo({...guestInfo, name: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider ml-1">Số điện thoại *</label>
                        <input 
                          type="tel" 
                          placeholder="Nhập số điện thoại (10 số)"
                          value={guestInfo.phone}
                          maxLength={10}
                          onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, '');
                            setGuestInfo({...guestInfo, phone: value});
                          }}
                          className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all ${
                            guestInfo.phone && !validatePhone(guestInfo.phone) 
                              ? 'border-red-500/50 focus:border-red-500' 
                              : 'border-white/10 focus:border-primary'
                          }`}
                        />
                        {guestInfo.phone && !validatePhone(guestInfo.phone) && (
                          <p className="text-[10px] text-red-500 ml-1">Số điện thoại phải có đúng 10 chữ số</p>
                        )}
                      </div>
                      <div className="sm:col-span-2 space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider ml-1">Email (Không bắt buộc)</label>
                        <input 
                          type="email" 
                          placeholder="Nhập email để nhận vé"
                          value={guestInfo.email}
                          onChange={(e) => setGuestInfo({...guestInfo, email: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-5 md:p-8 rounded-3xl border border-white/10">
              <h3 className="text-base md:text-lg font-bold mb-6">Hình thức thanh toán</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                <button 
                  onClick={() => setPaymentMethod('momo')}
                  className={`p-3 md:p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 md:gap-3 ${
                    paymentMethod === 'momo' 
                      ? 'bg-[#A50064]/10 border-[#A50064] text-[#A50064]' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center overflow-hidden ${paymentMethod === 'momo' ? 'bg-[#A50064]' : 'bg-white/10'}`}>
                    <span className="text-white font-black text-[10px] md:text-xs">MoMo</span>
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-wider">Ví MoMo</span>
                </button>

                <button 
                  onClick={() => setPaymentMethod('zalopay')}
                  className={`p-3 md:p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 md:gap-3 ${
                    paymentMethod === 'zalopay' 
                      ? 'bg-[#008FE5]/10 border-[#008FE5] text-[#008FE5]' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center overflow-hidden ${paymentMethod === 'zalopay' ? 'bg-[#008FE5]' : 'bg-white/10'}`}>
                    <span className="text-white font-black text-[8px] md:text-[10px]">ZaloPay</span>
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-wider">Ví ZaloPay</span>
                </button>

                <button 
                  onClick={() => setPaymentMethod('qr')}
                  className={`p-3 md:p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 md:gap-3 ${
                    paymentMethod === 'qr' 
                      ? 'bg-blue-500/10 border-blue-500 text-blue-500' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center ${paymentMethod === 'qr' ? 'bg-blue-500 text-white' : 'bg-white/10'}`}>
                    <QrCode className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-wider text-center">Thanh toán QR</span>
                </button>

                <button 
                  onClick={() => setPaymentMethod('direct')}
                  className={`p-3 md:p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 md:gap-3 ${
                    paymentMethod === 'direct' 
                      ? 'bg-primary/10 border-primary text-primary' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center ${paymentMethod === 'direct' ? 'bg-primary text-white' : 'bg-white/10'}`}>
                    <CardIcon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <span className="font-bold text-[10px] uppercase tracking-wider text-center">Tại rạp</span>
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2"
          >
            <div className="bg-white/5 p-6 md:p-8 rounded-3xl border border-white/10 sticky top-24">
              <h3 className="text-lg md:text-xl font-bold mb-6">Tổng thanh toán</h3>
              
              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">Tiền vé</span>
                  <span className="font-medium">{(booking.seatTotal || booking.total).toLocaleString()}đ</span>
                </div>
                {booking.comboTotal > 0 && (
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-400">Bỏng & Nước</span>
                    <span className="font-medium">{booking.comboTotal.toLocaleString()}đ</span>
                  </div>
                )}
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">Tạm tính</span>
                  <span className="font-medium">{booking.total.toLocaleString()}đ</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-xs md:text-sm text-green-500">
                    <span>Giảm giá ({(discount * 100)}%)</span>
                    <span>-{(booking.total * discount).toLocaleString()}đ</span>
                  </div>
                )}
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-400">Phí dịch vụ</span>
                  <span className="font-medium">Miễn phí</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 md:pt-6 mb-6 md:mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-xs md:text-sm text-gray-400">Tổng cộng</span>
                  <span className="text-2xl md:text-3xl font-bold text-primary">
                    {finalTotal.toLocaleString()}đ
                  </span>
                </div>
              </div>

              <button 
                onClick={handlePay}
                disabled={isProcessing || isExpired || (!user && (!guestInfo.name || !guestInfo.phone))}
                className={`btn w-full py-3 md:py-4 text-base md:text-lg ${isProcessing || isExpired || (!user && (!guestInfo.name || !guestInfo.phone)) ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Đang xử lý...
                  </div>
                ) : isExpired ? (
                  <>
                    <AlertCircle className="w-5 h-5 md:w-6 md:h-6" />
                    Thời gian đã hết
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />
                    Thanh toán ngay
                  </>
                )}
              </button>
              <p className="text-center text-[10px] text-gray-500 mt-4">
                Giao dịch được bảo mật bởi hệ thống mã hóa 256-bit.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* MoMo Payment Modal */}
      {showMomoModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/80 backdrop-blur-md"
          onClick={() => setShowMomoModal(false)}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1a1a1a] w-full max-w-md max-h-full overflow-y-auto rounded-3xl border border-white/10 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowMomoModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10"
            >
              <AlertCircle className="w-4 h-4 rotate-45" />
            </button>

            <div className="bg-[#A50064] p-5 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl mx-auto mb-3 md:mb-4 flex items-center justify-center shadow-lg">
                <span className="text-[#A50064] font-black text-base md:text-xl">MoMo</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">Thanh toán qua Ví MoMo</h3>
              <p className="text-white/70 text-xs md:text-sm mt-1">Quét mã để thanh toán</p>
            </div>

            <div className="p-5 md:p-6 text-center">
              <div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-xl">
                {/* Simulated QR Code */}
                <div className="w-40 h-40 bg-gray-100 flex items-center justify-center relative overflow-hidden rounded-lg">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '10px 10px' }} />
                  <div className="w-32 h-32 border-4 border-[#A50064] rounded-lg flex items-center justify-center">
                    <div className="w-24 h-24 bg-[#A50064]/10 flex items-center justify-center">
                      <span className="text-[#A50064] font-bold text-[8px] uppercase tracking-widest text-center">
                        CINEMA PLUS<br/>PAYMENT<br/>{finalTotal}đ
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4">
                <div className="bg-white/5 p-3 md:p-4 rounded-2xl border border-white/10">
                  <div className="flex justify-between text-xs md:text-sm mb-1">
                    <span className="text-gray-400">Số tiền cần thanh toán</span>
                    <span className="font-bold text-white">{finalTotal.toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-400">Mã đơn hàng</span>
                    <span className="font-mono text-white">#CP{Date.now().toString().slice(-6)}</span>
                  </div>
                </div>

                <a 
                  href={`https://momo.vn/pay?amount=${finalTotal}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 md:py-4 bg-[#A50064] hover:bg-[#80004d] text-white rounded-2xl font-bold text-sm md:text-base transition-all shadow-lg shadow-[#A50064]/20"
                >
                  Mở ứng dụng MoMo
                </a>

                <button 
                  onClick={() => {
                    setIsProcessing(true);
                    setShowMomoModal(false);
                    setTimeout(() => completeBooking(), 2000);
                  }}
                  className="w-full py-3 md:py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-sm md:text-base transition-all border border-white/10"
                >
                  Xác nhận đã thanh toán
                </button>

                <button 
                  onClick={() => setShowMomoModal(false)}
                  className="text-gray-500 hover:text-white text-xs md:text-sm transition-colors"
                >
                  Hủy giao dịch
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* QR Payment Modal */}
      {showQrModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/80 backdrop-blur-md"
          onClick={() => setShowQrModal(false)}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1a1a1a] w-full max-w-md max-h-full overflow-y-auto rounded-3xl border border-white/10 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10"
            >
              <AlertCircle className="w-4 h-4 rotate-45" />
            </button>

            <div className="bg-blue-600 p-5 md:p-6 text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-2xl mx-auto mb-3 md:mb-4 flex items-center justify-center shadow-lg">
                <QrCode className="text-blue-600 w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">Thanh toán bằng QR</h3>
              <p className="text-white/70 text-xs md:text-sm mt-1">Quét mã VietQR để thanh toán</p>
            </div>

            <div className="p-5 md:p-6 text-center">
              <div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-xl">
                {/* Simulated VietQR */}
                <div className="w-40 h-40 bg-gray-100 flex items-center justify-center relative overflow-hidden rounded-lg">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '10px 10px' }} />
                  <div className="w-32 h-32 border-4 border-blue-600 rounded-lg flex items-center justify-center">
                    <div className="w-24 h-24 bg-blue-600/10 flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-[8px] uppercase tracking-widest text-center">
                        VIETQR<br/>TECHCOMBANK<br/>{finalTotal}đ
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4">
                <div className="bg-white/5 p-3 md:p-4 rounded-2xl border border-white/10 text-left space-y-1 md:space-y-2">
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-400">Ngân hàng</span>
                    <span className="font-bold text-white">Techcombank</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-400">Số tài khoản</span>
                    <span className="font-bold text-white">1903 1234 5678 90</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-400">Chủ tài khoản</span>
                    <span className="font-bold text-white">CINEMA PLUS VIETNAM</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-400">Nội dung</span>
                    <span className="font-bold text-primary">CP{Date.now().toString().slice(-6)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setIsProcessing(true);
                    setShowQrModal(false);
                    setTimeout(() => completeBooking(), 2000);
                  }}
                  className="w-full py-3 md:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm md:text-base transition-all shadow-lg shadow-blue-600/20"
                >
                  Tôi đã chuyển khoản
                </button>

                <button 
                  onClick={() => setShowQrModal(false)}
                  className="text-gray-500 hover:text-white text-xs md:text-sm transition-colors"
                >
                  Hủy giao dịch
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* ZaloPay Payment Modal */}
      {showZalopayModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/80 backdrop-blur-md"
          onClick={() => setShowZalopayModal(false)}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1a1a1a] w-full max-w-md max-h-full overflow-y-auto rounded-3xl border border-white/10 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowZalopayModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10"
            >
              <AlertCircle className="w-4 h-4 rotate-45" />
            </button>

            <div className="bg-[#008FE5] p-5 text-center">
              <div className="w-12 h-12 bg-white rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-lg">
                <span className="text-[#008FE5] font-black text-[10px]">ZaloPay</span>
              </div>
              <h3 className="text-lg font-bold text-white">Thanh toán qua Ví ZaloPay</h3>
              <p className="text-white/70 text-xs mt-1">Quét mã để thanh toán</p>
            </div>

            <div className="p-5 md:p-6 text-center">
              <div className="bg-white p-3 rounded-2xl inline-block mb-4 shadow-xl">
                {/* Simulated QR Code */}
                <div className="w-40 h-40 bg-gray-100 flex items-center justify-center relative overflow-hidden rounded-lg">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '10px 10px' }} />
                  <div className="w-32 h-32 border-4 border-[#008FE5] rounded-lg flex items-center justify-center">
                    <div className="w-24 h-24 bg-[#008FE5]/10 flex items-center justify-center">
                      <span className="text-[#008FE5] font-bold text-[8px] uppercase tracking-widest text-center">
                        CINEMA PLUS<br/>ZALOPAY<br/>{finalTotal}đ
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 md:space-y-4">
                <div className="bg-white/5 p-3 md:p-4 rounded-2xl border border-white/10">
                  <div className="flex justify-between text-xs md:text-sm mb-1">
                    <span className="text-gray-400">Số tiền cần thanh toán</span>
                    <span className="font-bold text-white">{finalTotal.toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-gray-400">Mã đơn hàng</span>
                    <span className="font-mono text-white">#CPZ{Date.now().toString().slice(-6)}</span>
                  </div>
                </div>

                <a 
                  href={`https://zalopay.vn/pay?amount=${finalTotal}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 md:py-4 bg-[#008FE5] hover:bg-[#0077c0] text-white rounded-2xl font-bold text-sm md:text-base transition-all shadow-lg shadow-[#008FE5]/20"
                >
                  Mở ứng dụng ZaloPay
                </a>

                <button 
                  onClick={() => {
                    setIsProcessing(true);
                    setShowZalopayModal(false);
                    setTimeout(() => completeBooking(), 2000);
                  }}
                  className="w-full py-3 md:py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-sm md:text-base transition-all border border-white/10"
                >
                  Xác nhận đã thanh toán
                </button>

                <button 
                  onClick={() => setShowZalopayModal(false)}
                  className="text-gray-500 hover:text-white text-xs md:text-sm transition-colors"
                >
                  Hủy giao dịch
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      {/* Timeout Overlay */}
      <AnimatePresence>
        {isExpired && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-5 bg-black/90 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-zinc-900 p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl max-w-md w-full text-center"
            >
              <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
                <Clock className="w-10 h-10 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Hết thời gian thanh toán</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Rất tiếc, thời gian giữ ghế của bạn đã hết. Các ghế bạn chọn đã được giải phóng để người khác có thể đặt.
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => navigate('/')}
                  className="btn w-full py-4"
                >
                  Quay lại trang chủ
                </button>
                <button 
                  onClick={() => navigate(-1)}
                  className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold transition-all border border-white/10"
                >
                  Chọn lại ghế
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
