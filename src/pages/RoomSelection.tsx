import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { movies, rooms } from '../data';
import { ChevronLeft, Star, Info, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Room } from '../types';

export default function RoomSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<any>(null);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  useEffect(() => {
    const found = movies.find(m => m.id === Number(id));
    if (found) {
      setMovie(found);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  if (!movie) return null;

  const handleContinue = () => {
    if (selectedRoom) {
      const room = rooms.find(r => r.id === selectedRoom);
      if (room) {
        // Initialize booking with room info
        const initialBooking = {
          movieId: movie.id,
          roomId: room.id,
          roomType: room.type,
          seats: [],
          total: 0,
          seatTotal: 0,
          comboTotal: 0,
          discount: 0,
          finalTotal: 0,
          timestamp: Date.now()
        };
        localStorage.setItem('currentBooking', JSON.stringify(initialBooking));
        navigate(`/booking/${movie.id}`);
      }
    }
  };

  return (
    <div className="pb-20 min-h-screen bg-black">
      <div className="container-custom max-w-5xl">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Quay lại
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Chọn hạng phòng</h1>
          <p className="text-gray-400">Vui lòng chọn loại phòng phù hợp với nhu cầu của bạn</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {rooms.map((room) => (
            <motion.div
              key={room.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedRoom(room.id)}
              className={`relative p-8 rounded-3xl border-2 transition-all cursor-pointer overflow-hidden ${
                selectedRoom === room.id 
                  ? 'bg-primary/10 border-primary shadow-[0_0_30px_rgba(229,9,20,0.2)]' 
                  : 'bg-white/5 border-white/10 hover:border-white/30'
              }`}
            >
              {selectedRoom === room.id && (
                <div className="absolute top-4 right-4 text-primary">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
              )}

              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  room.type === 'gold' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-primary/20 text-primary'
                }`}>
                  <Star className="w-6 h-6" fill="currentColor" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{room.name}</h3>
                  <p className="text-primary font-bold">Từ {room.basePrice.toLocaleString()}đ</p>
                </div>
              </div>

              <p className="text-gray-400 mb-8 leading-relaxed">
                {room.description}
              </p>

              <div className="space-y-3">
                <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Tiện ích nổi bật</p>
                {room.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </div>
                ))}
              </div>

              {room.type === 'gold' && (
                <div className="mt-8 p-4 bg-yellow-500/10 rounded-2xl border border-yellow-500/20 flex gap-3 items-start">
                  <Info className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-yellow-500/80 leading-relaxed">
                    Phòng Gold Class có số lượng ghế ít hơn, đảm bảo sự riêng tư và thoải mái tối đa cho quý khách.
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleContinue}
            disabled={!selectedRoom}
            className={`btn px-12 py-4 text-lg font-bold ${
              !selectedRoom ? 'opacity-50 cursor-not-allowed grayscale' : ''
            }`}
          >
            Tiếp tục chọn ghế
          </button>
        </div>
      </div>
    </div>
  );
}
