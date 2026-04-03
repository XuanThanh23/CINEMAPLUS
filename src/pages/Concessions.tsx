import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { combos, movies } from '../data';
import { ChevronLeft, CreditCard, Plus, Minus, Popcorn, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Concessions() {
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);
  const [selectedCombos, setSelectedCombos] = useState<{ [key: number]: number }>({});
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isExpired, setIsExpired] = useState(false);

  const handleTimeout = () => {
    if (booking?.movieId) {
      localStorage.removeItem(`checkoutExpiry_${booking.movieId}`);
    }
    localStorage.removeItem('currentBooking');
    setIsExpired(true);
  };

  useEffect(() => {
    if (!booking?.movieId) return;
    
    const expiryKey = `checkoutExpiry_${booking.movieId}`;
    const expiry = localStorage.getItem(expiryKey);
    
    if (expiry) {
      const now = Date.now();
      const remaining = Math.max(0, Math.floor((parseInt(expiry) - now) / 1000));
      setTimeLeft(remaining);
      if (remaining <= 0) handleTimeout();
    }
  }, [booking?.movieId]);

  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === null || prev <= 0) {
          clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const saved = localStorage.getItem('currentBooking');
    if (saved) {
      setBooking(JSON.parse(saved));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!booking) return null;

  const movie = movies.find(m => m.id === booking.movieId);

  const updateCombo = (id: number, delta: number) => {
    setSelectedCombos(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const comboTotal = Object.entries(selectedCombos).reduce((acc, [id, qty]) => {
    const combo = combos.find(c => c.id === Number(id));
    return acc + (combo?.price || 0) * (qty as number);
  }, 0);

  const finalTotal = booking.total + comboTotal;

  const handleNext = () => {
    const comboData = Object.entries(selectedCombos)
      .filter(([_, qty]) => (qty as number) > 0)
      .map(([id, qty]) => ({ comboId: Number(id), quantity: qty as number }));

    const updatedBooking = {
      ...booking,
      combos: comboData,
      total: finalTotal, // This total now includes combos
      seatTotal: booking.total, // Keep original seat total for reference
      comboTotal: comboTotal
    };

    localStorage.setItem('currentBooking', JSON.stringify(updatedBooking));
    navigate('/checkout');
  };

  return (
    <div className="pb-20">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Quay lại chọn ghế
          </button>

          {timeLeft !== null && (
            <div className="flex items-center gap-3 md:gap-4 bg-primary/10 border border-primary/20 px-4 md:px-6 py-2 md:py-3 rounded-2xl">
              <div className="flex items-center gap-2 text-primary">
                <Clock className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
                <span className="text-xs md:text-sm font-bold uppercase tracking-wider">Thời gian còn lại:</span>
              </div>
              <span className={`text-xl md:text-2xl font-mono font-bold ${timeLeft < 60 ? 'text-red-500 animate-bounce' : 'text-white'}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-8">
            <div className="flex items-center gap-3 mb-2">
              <Popcorn className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Bỏng & Nước</h2>
            </div>
            <p className="text-gray-400">Thêm combo để trải nghiệm điện ảnh trọn vẹn hơn</p>

            <div className="grid gap-6">
              {combos.map((combo) => (
                <motion.div 
                  key={combo.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col md:flex-row gap-6 items-center"
                >
                  <img src={combo.image} alt={combo.name} className="w-32 h-32 object-cover rounded-2xl" />
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-bold mb-2">{combo.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{combo.desc}</p>
                    <span className="text-primary font-bold text-lg">{combo.price.toLocaleString()}đ</span>
                  </div>
                  <div className="flex items-center gap-4 bg-white/10 p-2 rounded-2xl">
                    <button 
                      onClick={() => updateCombo(combo.id, -1)}
                      className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-bold text-xl">{selectedCombos[combo.id] || 0}</span>
                    <button 
                      onClick={() => updateCombo(combo.id, 1)}
                      className="w-10 h-10 rounded-xl bg-primary hover:bg-primary/80 flex items-center justify-center transition-colors shadow-lg shadow-primary/20"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div 
              onClick={handleNext}
              className="p-6 rounded-3xl border border-dashed border-white/20 text-center cursor-pointer hover:bg-white/5 transition-colors"
            >
              <p className="text-gray-400">Không, cảm ơn. Tôi không muốn dùng thêm bỏng nước.</p>
            </div>
          </div>

          <div className="w-full lg:w-96">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 sticky top-24">
              <h3 className="text-xl font-bold mb-6">Tóm tắt đơn hàng</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Tiền vé ({booking.seats.length} ghế)</span>
                  <span className="font-medium">{booking.total.toLocaleString()}đ</span>
                </div>
                {comboTotal > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Bỏng & Nước</span>
                    <span className="font-medium">{comboTotal.toLocaleString()}đ</span>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Tổng cộng</span>
                  <span className="text-3xl font-bold text-primary">
                    {finalTotal.toLocaleString()}đ
                  </span>
                </div>
              </div>

              <button 
                onClick={handleNext}
                className="btn w-full py-4 text-lg"
              >
                <CreditCard className="w-6 h-6" />
                Tiếp tục thanh toán
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Timeout Overlay */}
      {isExpired && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-5 bg-black/90 backdrop-blur-xl">
          <div className="bg-zinc-900 p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl max-w-md w-full text-center">
            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
              <Clock className="w-10 h-10 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Hết thời gian đặt vé</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Rất tiếc, thời gian giữ ghế của bạn đã hết. Vui lòng thực hiện lại thao tác đặt vé.
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => navigate('/')}
                className="btn w-full py-4"
              >
                Quay lại trang chủ
              </button>
              <button 
                onClick={() => {
                  setIsExpired(false);
                  window.location.reload();
                }}
                className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold transition-all border border-white/10"
              >
                Thử lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
