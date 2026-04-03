import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, rooms } from '../data';
import { ChevronLeft, CreditCard, Star, Armchair, Users, Monitor, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { RoomType } from '../types';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === Number(id));
  
  const [booking, setBooking] = useState<any>(null);
  const [selectedSeats, setSelectedSeats] = useState<{ index: number; type: string; price: number }[]>([]);
  const [takenSeats, setTakenSeats] = useState<number[]>([]);
  const [pendingSeats, setPendingSeats] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isExpired, setIsExpired] = useState(false);

  const handleTimeout = () => {
    localStorage.removeItem(`checkoutExpiry_${id}`);
    localStorage.removeItem('currentBooking');
    setIsExpired(true);
  };

  useEffect(() => {
    // Timer logic for this specific movie
    const expiryKey = `checkoutExpiry_${id}`;
    const expiry = localStorage.getItem(expiryKey);
    
    if (expiry) {
      const now = Date.now();
      const remaining = Math.max(0, Math.floor((parseInt(expiry) - now) / 1000));
      setTimeLeft(remaining);
      if (remaining <= 0) handleTimeout();
    }
  }, [id]);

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
    const savedBooking = localStorage.getItem('currentBooking');
    const currentBooking = savedBooking ? JSON.parse(savedBooking) : null;
    
    if (currentBooking) {
      setBooking(currentBooking);
    } else if (movie) {
      // Initialize default booking if missing
      const standardRoom = rooms.find(r => r.type === 'standard') || rooms[0];
      const defaultBooking = {
        movieId: movie.id,
        movieTitle: movie.title,
        roomId: standardRoom.id,
        roomName: standardRoom.name,
        time: '19:00',
        date: new Date().toISOString().split('T')[0],
        price: movie.price
      };
      setBooking(defaultBooking);
      localStorage.setItem('currentBooking', JSON.stringify(defaultBooking));
    }

    const bookingTime = currentBooking?.time || '19:00';
    const takenKey = `takenSeats_${id}_${bookingTime}`;
    const pendingKey = `pendingSeats_${id}_${bookingTime}`;
    
    const savedTaken = localStorage.getItem(takenKey);
    let currentTaken: number[] = [];
    if (savedTaken) {
      currentTaken = JSON.parse(savedTaken);
      setTakenSeats(currentTaken);
    } else {
      // Generate 60-85 random taken seats for simulation (increased as requested)
      const count = 60 + Math.floor(Math.random() * 25);
      const seats = new Set<number>();
      while(seats.size < count) {
        seats.add(Math.floor(Math.random() * 100));
      }
      currentTaken = Array.from(seats);
      setTakenSeats(currentTaken);
      localStorage.setItem(takenKey, JSON.stringify(currentTaken));
    }

    const savedPending = localStorage.getItem(pendingKey);
    if (savedPending) {
      setPendingSeats(JSON.parse(savedPending));
    } else {
      // Generate 5-15 random pending seats (others selecting)
      const count = 5 + Math.floor(Math.random() * 10);
      const seats = new Set<number>();
      while(seats.size < count) {
        const s = Math.floor(Math.random() * 100);
        if (!currentTaken.includes(s)) seats.add(s);
      }
      const pendingArr = Array.from(seats);
      setPendingSeats(pendingArr);
      localStorage.setItem(pendingKey, JSON.stringify(pendingArr));
    }
  }, [id, movie, navigate]);

  if (!movie || !booking) return <div className="text-center">Đang tải...</div>;

  const room = rooms.find(r => r.id === booking.roomId);
  if (!room) return null;

  const getSeatInfo = (index: number) => {
    if (room.type === 'gold') {
      return { type: 'VIP Massage', price: room.basePrice };
    }

    // Standard room logic
    const row = Math.floor(index / 10);
    const col = index % 10;

    if (row >= 8) {
      return { type: 'Sweetbox (Đôi)', price: room.basePrice * 1.5 };
    }
    if (row >= 2 && row <= 6 && col >= 2 && col <= 7) {
      return { type: 'VIP Trung tâm', price: room.basePrice + 20000 };
    }
    return { type: 'Ghế thường', price: room.basePrice };
  };

  const toggleSeat = (index: number) => {
    if (takenSeats.includes(index)) return;
    
    const seatInfo = getSeatInfo(index);
    setSelectedSeats(prev => {
      const isSelected = prev.find(s => s.index === index);
      if (isSelected) {
        return prev.filter(s => s.index !== index);
      } else {
        return [...prev, { index, ...seatInfo }];
      }
    });
  };

  const seatTotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const handleCheckout = () => {
    if (selectedSeats.length === 0) return;
    
    const updatedBooking = {
      ...booking,
      seats: selectedSeats,
      seatTotal: seatTotal,
      total: seatTotal,
      finalTotal: seatTotal,
      timestamp: Date.now()
    };
    
    localStorage.setItem('currentBooking', JSON.stringify(updatedBooking));
    
    // Start/Update timer for this specific movie
    const expiryKey = `checkoutExpiry_${id}`;
    if (!localStorage.getItem(expiryKey)) {
      localStorage.setItem(expiryKey, (Date.now() + 10 * 60 * 1000).toString());
    }
    
    // Hold seats
    const pendingKey = `pendingSeats_${id}`;
    const currentPending = JSON.parse(localStorage.getItem(pendingKey) || '[]');
    const newPending = [...new Set([...currentPending, ...selectedSeats.map(s => s.index)])];
    localStorage.setItem(pendingKey, JSON.stringify(newPending));
    
    navigate('/concessions');
  };

  const rows = room.type === 'gold' ? 5 : 10;
  const cols = room.type === 'gold' ? 6 : 10;

  const renderSeats = () => {
    const seats = [];
    for (let r = 0; r < rows; r++) {
      if (room.type !== 'gold' && r >= 8) {
        // Sweetbox rows: 5 double seats
        for (let c = 0; c < 5; c++) {
          const index = r * 10 + c * 2;
          seats.push({ index, span: 2 });
        }
      } else {
        for (let c = 0; c < cols; c++) {
          const index = r * cols + c;
          seats.push({ index, span: 1 });
        }
      }
    }
    return seats;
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
            Quay lại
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
          {/* Seat Map */}
          <div className="flex-1 bg-white/5 p-8 rounded-3xl border border-white/10">
            <div className="text-center mb-16 relative">
              <div className="w-full h-1.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent rounded-full mb-4 shadow-[0_0_25px_rgba(229,9,20,0.4)]" />
              <div className="flex flex-col items-center gap-1">
                <Monitor className="w-6 h-6 text-primary/60" />
                <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold">Màn hình chính</span>
              </div>
            </div>

            <div className={`grid gap-3 max-w-2xl mx-auto`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
              {renderSeats().map(({ index, span }) => {
                const isTaken = takenSeats.includes(index);
                const isPending = pendingSeats.includes(index);
                const isSelected = selectedSeats.find(s => s.index === index);
                const seatInfo = getSeatInfo(index);
                
                let seatColor = 'text-white/20';
                let bgColor = 'bg-white/5 hover:bg-white/10';
                
                if (isTaken) {
                  seatColor = 'text-red-900/40';
                  bgColor = 'bg-red-900/10 cursor-not-allowed';
                } else if (isPending) {
                  seatColor = 'text-white/60';
                  bgColor = 'bg-primary/40 cursor-not-allowed animate-pulse border border-primary/30';
                } else if (isSelected) {
                  seatColor = 'text-white';
                  bgColor = 'bg-primary scale-110 shadow-[0_0_15px_rgba(229,9,20,0.6)]';
                } else {
                  if (seatInfo.type.includes('VIP')) {
                    seatColor = 'text-yellow-500/40';
                    bgColor = 'bg-yellow-500/5 hover:bg-yellow-500/10 border border-yellow-500/10';
                  } else if (seatInfo.type.includes('Sweetbox')) {
                    seatColor = 'text-pink-500/40';
                    bgColor = 'bg-pink-500/5 hover:bg-pink-500/10 border border-pink-500/10';
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => toggleSeat(index)}
                    disabled={isTaken || isPending}
                    style={{ gridColumn: `span ${span}` }}
                    className={`
                      ${span === 2 ? 'aspect-[2/1]' : 'aspect-square'} 
                      rounded-xl transition-all duration-300 flex items-center justify-center relative group
                      ${bgColor}
                    `}
                  >
                    <Armchair className={`${span === 2 ? 'w-1/2 h-1/2' : 'w-2/5 h-2/5'} transition-colors duration-300 ${seatColor}`} />
                    
                    {/* Status Indicators */}
                    {!isSelected && !isTaken && !isPending && (
                      <div className="absolute top-1 right-1">
                        {seatInfo.type.includes('VIP') && (
                          <Star className="w-2 h-2 text-yellow-500" fill="currentColor" />
                        )}
                        {seatInfo.type.includes('Sweetbox') && (
                          <Users className="w-2.5 h-2.5 text-pink-500" />
                        )}
                      </div>
                    )}
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-white text-black text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none shadow-xl z-20 transition-all transform translate-y-2 group-hover:translate-y-0">
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="whitespace-nowrap">{seatInfo.type}</span>
                        <span className="text-primary">{seatInfo.price.toLocaleString()}đ</span>
                      </div>
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-wider">
              {room.type !== 'gold' ? (
                <>
                  <div className="flex items-center gap-3 text-gray-500">
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                      <Armchair className="w-4 h-4 text-white/20" />
                    </div>
                    <span>Ghế thường</span>
                  </div>
                  <div className="flex items-center gap-3 text-yellow-500">
                    <div className="w-8 h-8 bg-yellow-500/10 rounded-lg flex items-center justify-center border border-yellow-500/20">
                      <Armchair className="w-4 h-4" />
                    </div>
                    <span>Ghế VIP</span>
                  </div>
                  <div className="flex items-center gap-3 text-pink-500">
                    <div className="w-8 h-8 bg-pink-500/10 rounded-lg flex items-center justify-center border border-pink-500/20">
                      <Armchair className="w-4 h-4" />
                    </div>
                    <span>Sweetbox</span>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3 text-yellow-500">
                  <div className="w-8 h-8 bg-yellow-500/10 rounded-lg flex items-center justify-center border border-yellow-500/20">
                    <Armchair className="w-4 h-4" />
                  </div>
                  <span>VIP Massage</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-primary">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_10px_rgba(229,9,20,0.4)]">
                  <Armchair className="w-4 h-4 text-white" />
                </div>
                <span>Đang chọn</span>
              </div>
              <div className="flex items-center gap-3 text-red-900/60">
                <div className="w-8 h-8 bg-red-900/10 rounded-lg flex items-center justify-center">
                  <Armchair className="w-4 h-4" />
                </div>
                <span>Đã đặt</span>
              </div>
            </div>
          </div>

          {/* Summary Panel */}
          <div className="w-full lg:w-96">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 sticky top-24">
              <h3 className="text-xl font-bold mb-6">Thông tin đặt vé</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Phim</span>
                  <span className="font-medium text-right">{movie.title}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Phòng</span>
                  <span className={`font-bold ${room.type === 'gold' ? 'text-yellow-500' : 'text-white'}`}>
                    {room.name}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Số lượng ghế</span>
                  <span className="font-medium">{selectedSeats.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Vị trí ghế</span>
                  <span className="font-medium text-primary text-right max-w-[150px]">
                    {selectedSeats.length > 0 
                      ? selectedSeats.map(s => `S${s.index + 1}`).join(', ') 
                      : 'Chưa chọn'}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Tổng cộng</span>
                  <span className="text-3xl font-bold text-primary">
                    {seatTotal.toLocaleString()}đ
                  </span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={selectedSeats.length === 0}
                className={`btn w-full py-4 text-lg ${selectedSeats.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <CreditCard className="w-6 h-6" />
                Chọn Bỏng & Nước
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
