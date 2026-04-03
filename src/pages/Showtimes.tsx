import React, { useState } from 'react';
import { Calendar, Clock, MapPin, ChevronRight, AlertCircle } from 'lucide-react';
import { movies, rooms } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function Showtimes() {
  const navigate = useNavigate();
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showAlert, setShowAlert] = useState(false);

  // Generate next 7 days
  const days = React.useMemo(() => Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    return {
      name: i === 0 ? 'Hôm nay' : dayNames[d.getDay()],
      date: `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}`,
      fullDate: d.toISOString().split('T')[0],
      active: i === 0
    };
  }), []);

  const [activeDay, setActiveDay] = useState(days[0].fullDate);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [constraints, setConstraints] = React.useState({ left: 0, right: 0 });

  React.useEffect(() => {
    if (scrollRef.current) {
      const { scrollWidth, offsetWidth } = scrollRef.current;
      setConstraints({ left: -(scrollWidth - offsetWidth), right: 0 });
    }
  }, [days]);

  const currentlyShowingMovies = movies.filter(m => !m.releaseDate);

  // Function to get random movies for a specific day
  const getMoviesForDay = (day: string) => {
    // Use the date string as a seed for consistent randomness on the same day
    // Improved seed calculation: YYYYMMDD to ensure unique seed per day
    const parts = day.split('-').map(Number);
    const seed = parts[0] * 10000 + parts[1] * 100 + parts[2];
    
    // Create a copy and shuffle using the seed
    const shuffled = [...currentlyShowingMovies];
    let currentSeed = seed;
    
    for (let i = shuffled.length - 1; i > 0; i--) {
      // Deterministic pseudo-random number generator
      const x = Math.sin(currentSeed++) * 10000;
      const j = Math.floor((x - Math.floor(x)) * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    // Return a subset of movies (e.g., 8 movies per day)
    return shuffled.slice(0, 8);
  };

  const dailyMovies = getMoviesForDay(activeDay);

  const handleTimeSelect = (movieId: number, time: string) => {
    setSelectedMovieId(movieId);
    setSelectedTime(time);
  };

  const handleBooking = (movieId: number) => {
    if (selectedMovieId !== movieId || !selectedTime) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
      return;
    }

    const movie = movies.find(m => m.id === movieId);
    const standardRoom = rooms.find(r => r.type === 'standard') || rooms[0];

    if (movie) {
      const booking = {
        movieId: movie.id,
        movieTitle: movie.title,
        roomId: standardRoom.id,
        roomName: standardRoom.name,
        time: selectedTime,
        date: activeDay,
        price: movie.price
      };
      localStorage.setItem('currentBooking', JSON.stringify(booking));
      navigate(`/booking/${movieId}`);
    }
  };

  return (
    <div className="container-custom py-12 relative">
      <AnimatePresence>
        {showAlert && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold"
          >
            <AlertCircle size={20} />
            Bạn chưa chọn giờ xem phim
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-4">Lịch Chiếu Phim</h1>
        <p className="text-gray-400">Xem lịch chiếu phim tại rạp ở Hà Nội trong 7 ngày tới</p>
      </div>

      {/* Date Selector */}
      <div className="overflow-hidden cursor-grab active:cursor-grabbing mb-12">
        <motion.div 
          ref={scrollRef}
          drag="x"
          dragConstraints={constraints}
          dragElastic={0.1}
          className="flex gap-4 pb-4"
        >
          {days.map((day, i) => (
            <button 
              key={i}
              onClick={() => setActiveDay(day.fullDate)}
              className={`flex flex-col items-center min-w-[100px] p-4 rounded-2xl border transition-all ${
                activeDay === day.fullDate
                  ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
              }`}
            >
              <span className="text-xs font-medium uppercase mb-1">{day.name}</span>
              <span className="text-xl font-bold">{day.date}</span>
            </button>
          ))}
        </motion.div>
      </div>

      <div className="grid gap-8">
        {dailyMovies.map((movie, i) => movie && (
          <motion.div 
            key={`${activeDay}-${movie.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col md:flex-row gap-6 p-6"
          >
            <div className="w-full md:w-48 aspect-[2/3] rounded-2xl overflow-hidden shrink-0">
              <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">
                  {movie.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock size={14} />
                  {movie.duration}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold mb-4 uppercase tracking-tight">{movie.title}</h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-300 mb-3">
                    <MapPin size={16} className="text-primary" />
                    Rạp CINEMA PLUS - Hà Nội
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {(i % 2 === 0 
                      ? ['09:00', '11:30', '14:00', '16:30', '19:00', '21:30'] 
                      : ['10:00', '12:30', '15:00', '17:30', '20:00', '22:30']
                    ).map(time => (
                      <button 
                        key={time} 
                        onClick={() => handleTimeSelect(movie.id, time)}
                        className={`px-6 py-2 border rounded-xl text-sm font-bold transition-all ${
                          selectedMovieId === movie.id && selectedTime === time
                            ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/30'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center md:border-l md:border-white/10 md:pl-8">
              <button 
                onClick={() => handleBooking(movie.id)}
                className="btn py-3 px-8 group"
              >
                ĐẶT VÉ
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
