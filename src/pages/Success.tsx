import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import { PartyPopper, Home as HomeIcon, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { movies } from '../data';

export default function Success() {
  const navigate = useNavigate();
  const qrRef = useRef<HTMLCanvasElement>(null);
  const booking = React.useMemo(() => JSON.parse(localStorage.getItem('currentBooking') || 'null'), []);

  useEffect(() => {
    if (!booking) {
      navigate('/');
      return;
    }

    if (qrRef.current) {
      QRCode.toCanvas(
        qrRef.current,
        JSON.stringify({
          id: booking.timestamp,
          movie: booking.movieId,
          seats: booking.seats.map((s: any) => s.index),
          room: booking.roomType
        }),
        {
          width: 200,
          margin: 2,
          color: {
            dark: '#e50914',
            light: '#ffffff'
          }
        }
      );
    }
  }, [booking, navigate]);

  const handleDownload = () => {
    if (qrRef.current) {
      const canvas = qrRef.current;
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `ve-xem-phim-${booking.timestamp.toString().slice(-8)}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (!booking) return null;
  const movie = movies.find(m => m.id === booking.movieId);

  return (
    <div className="pb-20">
      <div className="container-custom max-w-xl text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/5 p-12 rounded-3xl border border-white/10"
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
              <PartyPopper className="w-10 h-10" />
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2">Đặt vé thành công!</h1>
          <p className="text-gray-400 mb-4">Cảm ơn bạn đã tin tưởng dịch vụ của chúng tôi.</p>
          
          {booking.instruction && (
            <div className="bg-primary/10 border border-primary/20 p-4 rounded-2xl mb-8 text-primary font-medium">
              {booking.instruction}
            </div>
          )}

          <div className="bg-white p-4 rounded-2xl inline-block mb-8 shadow-2xl">
            <canvas ref={qrRef} />
          </div>

          <div className="text-left bg-white/5 p-6 rounded-2xl border border-white/10 mb-8">
            <h3 className="font-bold text-lg mb-4 border-b border-white/10 pb-2">Vé điện tử</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Phim</span>
                <span className="font-medium">{movie?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Ghế</span>
                <span className="font-medium text-primary">
                  {booking.seats.map((s: any) => `S${s.index + 1}`).join(', ')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Tổng tiền</span>
                <span className="font-bold">{(booking.finalTotal || booking.total).toLocaleString()}đ</span>
              </div>
              {booking.discount > 0 && (
                <div className="flex justify-between text-green-500 text-xs italic">
                  <span>Đã tiết kiệm</span>
                  <span>-{booking.discount.toLocaleString()}đ</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-400">Mã vé</span>
                <span className="font-medium font-mono">#{booking.timestamp.toString().slice(-8)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => navigate('/')}
              className="btn flex-1 bg-white/10 hover:bg-white/20 text-white"
            >
              <HomeIcon className="w-5 h-5" />
              Về trang chủ
            </button>
            <button 
              onClick={handleDownload}
              className="btn flex-1"
            >
              <Download className="w-5 h-5" />
              Tải vé về
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
