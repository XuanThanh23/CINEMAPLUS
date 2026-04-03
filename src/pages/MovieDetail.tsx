import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, rooms } from '../data';
import { Ticket, ChevronLeft, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === Number(id));
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

  if (!movie) return <div className="text-center">Không tìm thấy phim</div>;

  const showtimes = movie.showtimes || ['09:00', '12:30', '15:45', '19:00', '21:15', '23:30'];

  const handleBooking = () => {
    if (!selectedTime) return;
    
    const standardRoom = rooms.find(r => r.type === 'standard') || rooms[0];
    const booking = {
      movieId: movie.id,
      movieTitle: movie.title,
      roomId: standardRoom.id,
      roomName: standardRoom.name,
      time: selectedTime,
      date: new Date().toISOString().split('T')[0],
      price: movie.price
    };
    localStorage.setItem('currentBooking', JSON.stringify(booking));
    navigate(`/booking/${movie.id}`);
  };

  return (
    <div className="pb-20 relative">
      {/* Background Banner */}
      <div className="absolute inset-0 h-[50vh] overflow-hidden -z-10">
        <img 
          src={movie.banner || movie.poster} 
          alt="" 
          className="w-full h-full object-cover opacity-20 blur-sm"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
      </div>

      <div className="container-custom pt-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Quay lại
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              {movie.trailer.includes('youtube.com') || movie.trailer.includes('youtu.be') ? (
                <iframe
                  src={movie.trailer.includes('watch?v=') 
                    ? `https://www.youtube.com/embed/${movie.trailer.split('v=')[1]?.split('&')[0]}?autoplay=1&mute=1&loop=1&playlist=${movie.trailer.split('v=')[1]?.split('&')[0]}`
                    : `https://www.youtube.com/embed/${movie.trailer.split('/').pop()}?autoplay=1&mute=1&loop=1&playlist=${movie.trailer.split('/').pop()}`
                  }
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video 
                  src={movie.trailer} 
                  autoPlay 
                  muted 
                  loop 
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{movie.title}</h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">4K Ultra HD</span>
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">{movie.category}</span>
              <span className="text-gray-400 text-sm">{movie.duration}</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 text-lg italic">
              "{movie.desc}"
            </p>

            <div className="space-y-4 mb-8">
              {movie.releaseDate && (
                <div className="flex items-start gap-3">
                  <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1">Khởi chiếu:</span>
                  <span className="text-primary font-bold">{movie.releaseDate}</span>
                </div>
              )}
              {movie.director && (
                <div className="flex items-start gap-3">
                  <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1">Đạo diễn:</span>
                  <span className="text-white font-medium">{movie.director}</span>
                </div>
              )}
              {movie.actors && movie.actors.length > 0 && (
                <div className="flex items-start gap-3">
                  <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mt-1">Diễn viên:</span>
                  <span className="text-white font-medium">{movie.actors.join(', ')}</span>
                </div>
              )}
            </div>
            
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mb-8">
              <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/10">
                <span className="text-gray-400">Giá vé</span>
                <span className="text-2xl font-bold text-primary">{movie.price.toLocaleString()}đ</span>
              </div>

              {!movie.releaseDate && (
                <div className="mb-8">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Chọn suất chiếu
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {showtimes.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 rounded-xl font-bold text-sm transition-all border ${
                          selectedTime === time 
                            ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(229,9,20,0.4)]' 
                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {movie.releaseDate ? (
                <button 
                  className="w-full py-4 text-lg bg-white/10 text-gray-400 rounded-xl font-bold cursor-not-allowed"
                  disabled
                >
                  PHIM SẮP RA MẮT
                </button>
              ) : (
                <button 
                  onClick={handleBooking}
                  disabled={!selectedTime}
                  className={`btn w-full py-4 text-lg transition-all ${!selectedTime ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
                >
                  <Ticket className="w-6 h-6" />
                  {selectedTime ? 'Đặt vé ngay' : 'Vui lòng chọn suất chiếu'}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
