import React from 'react';
import { useNavigate } from 'react-router-dom';
import { movies, promoCodes } from '../data';
import { Ticket, Star, Clock, Play, Clapperboard, Calendar, Gift, Info, AlertCircle, X, ChevronLeft, ChevronRight, Bell, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

const CountdownTimer = ({ releaseDate }: { releaseDate: string }) => {
  const [timeLeft, setTimeLeft] = React.useState<{ days: number, hours: number, minutes: number, seconds: number } | null>(null);

  React.useEffect(() => {
    const [day, month, year] = releaseDate.split('/').map(Number);
    const targetDate = new Date(year, month - 1, day).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [releaseDate]);

  if (!timeLeft) return <div className="text-xs font-bold text-primary">Đã khởi chiếu</div>;

  return (
    <div className="flex gap-2 text-white">
      <div className="flex flex-col items-center">
        <span className="text-lg font-black leading-none">{timeLeft.days}</span>
        <span className="text-[8px] uppercase opacity-60">Ngày</span>
      </div>
      <div className="text-lg font-black leading-none">:</div>
      <div className="flex flex-col items-center">
        <span className="text-lg font-black leading-none">{timeLeft.hours}</span>
        <span className="text-[8px] uppercase opacity-60">Giờ</span>
      </div>
      <div className="text-lg font-black leading-none">:</div>
      <div className="flex flex-col items-center">
        <span className="text-lg font-black leading-none">{timeLeft.minutes}</span>
        <span className="text-[8px] uppercase opacity-60">Phút</span>
      </div>
      <div className="text-lg font-black leading-none">:</div>
      <div className="flex flex-col items-center text-primary">
        <span className="text-lg font-black leading-none">{timeLeft.seconds}</span>
        <span className="text-[8px] uppercase opacity-60">Giây</span>
      </div>
    </div>
  );
};

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = React.useState<string | null>(null);

  const locationState = location.state as { error?: string; success?: string } | null;

  React.useEffect(() => {
    if (locationState?.error) {
      setError(locationState.error);
      // Clear state to prevent showing again
      window.history.replaceState({}, document.title);
      
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
    if (locationState?.success) {
      setSuccessMessage(locationState.success);
      // Clear state to prevent showing again
      window.history.replaceState({}, document.title);
      
      const timer = setTimeout(() => setSuccessMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [locationState]);

  const [heroIndex, setHeroIndex] = React.useState(0);
  const [showTrailer, setShowTrailer] = React.useState(false);
  const [trailerUrl, setTrailerUrl] = React.useState<string>("");
  const [subscribed, setSubscribed] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);
  const [notifiedMovies, setNotifiedMovies] = React.useState<number[]>(() => {
    const saved = localStorage.getItem('notifiedMovies');
    return saved ? JSON.parse(saved) : [];
  });

  React.useEffect(() => {
    localStorage.setItem('notifiedMovies', JSON.stringify(notifiedMovies));
  }, [notifiedMovies]);

  const handleNotifyMe = (id: number) => {
    const savedUser = localStorage.getItem('user');
    const currentUser = savedUser ? JSON.parse(savedUser) : null;

    if (!currentUser) {
      setError("Vui lòng đăng nhập để sử dụng tính năng nhận thông báo phim.");
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }

    setNotifiedMovies(prev => {
      if (prev.includes(id)) {
        setSuccessMessage(null);
        return prev.filter(mid => mid !== id);
      }
      setSuccessMessage("Chúng tôi sẽ gửi thông báo cho bạn khi phim khởi chiếu.");
      const timer = setTimeout(() => setSuccessMessage(null), 5000);
      return [...prev, id];
    });
  };

  const currentlyShowingMovies = React.useMemo(() => movies.filter(m => !m.releaseDate), []);
  const upcomingMoviesData = React.useMemo(() => movies.filter(m => !!m.releaseDate), []);

  const savedUser = localStorage.getItem('user');
  const currentUser = savedUser ? JSON.parse(savedUser) : null;

  const heroMovies = React.useMemo(() => 
    currentlyShowingMovies.length > 0 ? currentlyShowingMovies.slice(0, 5) : [],
    [currentlyShowingMovies]
  );
  const currentHero = heroMovies.length > 0 ? heroMovies[heroIndex % heroMovies.length] : null;

  const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return '';
    if (url.includes('youtube.com/watch?v=')) {
      const id = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('/').pop();
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    return url;
  };

  const handleOpenTrailer = (url: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setTrailerUrl(getYouTubeEmbedUrl(url));
    setShowTrailer(true);
  };

  const handleMovieClick = (id: number) => {
    navigate(`/movie/${id}`);
  };

  const nextHero = () => {
    if (heroMovies.length > 0) {
      setHeroIndex((prev) => (prev + 1) % heroMovies.length);
    }
  };
  const prevHero = () => {
    if (heroMovies.length > 0) {
      setHeroIndex((prev) => (prev - 1 + heroMovies.length) % heroMovies.length);
    }
  };

  React.useEffect(() => {
    if (showTrailer) return; // Pause auto-next when trailer is showing
    const timer = setInterval(nextHero, 5000);
    return () => clearInterval(timer);
  }, [showTrailer]);

  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowTrailer(false);
    };
    if (showTrailer) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [showTrailer]);

  const categories = React.useMemo(() => ["Tất cả", "Hoạt hình", "Hành động", "Kinh dị", "Tâm lý", "Lịch sử", "Khoa học viễn tưởng"], []);
  const [activeCategory, setActiveCategory] = React.useState("Tất cả");

  const categoryRef = React.useRef<HTMLDivElement>(null);
  const [categoryConstraints, setCategoryConstraints] = React.useState({ left: 0, right: 0 });

  React.useEffect(() => {
    if (categoryRef.current) {
      const { scrollWidth, offsetWidth } = categoryRef.current;
      setCategoryConstraints({ left: -(scrollWidth - offsetWidth), right: 0 });
    }
  }, [categories]);

  const filteredMovies = React.useMemo(() => 
    activeCategory === "Tất cả" 
      ? currentlyShowingMovies 
      : currentlyShowingMovies.filter(m => m.category === activeCategory),
    [activeCategory, currentlyShowingMovies]
  );

  return (
    <div>
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-24 left-1/2 z-[100] bg-red-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold whitespace-nowrap"
          >
            <AlertCircle className="w-5 h-5" />
            {error}
          </motion.div>
        )}
        {successMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-24 left-1/2 z-[100] bg-green-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold whitespace-nowrap"
          >
            <Check className="w-5 h-5" />
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - Banner Slider Style */}
      <section className="container-custom mt-[10px]">
        <div className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[25/10] w-full overflow-hidden rounded-3xl shadow-2xl group border border-white/5">
          {currentHero ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHero.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <img 
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  src={currentHero.banner || currentHero.poster}
                  alt={currentHero.title}
                  referrerPolicy="no-referrer"
                  style={{ imageRendering: 'auto' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-0 left-0 p-4 md:p-12 w-full md:max-w-3xl">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                      <span className="px-2 md:px-3 py-0.5 md:py-1 bg-primary text-white text-[8px] md:text-[10px] font-bold rounded uppercase tracking-wider">
                        Phim đang hot
                      </span>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                        <span className="text-xs md:text-sm font-bold">{currentHero.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-300">
                        <Clock className="w-3 h-3 md:w-4 md:h-4" />
                        <span className="text-xs md:text-sm">{currentHero.duration}</span>
                      </div>
                    </div>
                    
                    <h1 className="text-2xl md:text-5xl lg:text-7xl font-black mb-2 md:mb-4 text-white drop-shadow-2xl tracking-tight uppercase italic line-clamp-2">
                      {currentHero.title}
                    </h1>
                    
                    <p className="hidden md:block text-base text-gray-200 mb-8 line-clamp-2 max-w-2xl font-light leading-relaxed">
                      {currentHero.desc}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 md:gap-4">
                      <button 
                        onClick={() => handleMovieClick(currentHero.id)}
                        className="px-4 md:px-8 py-2 md:py-3.5 bg-primary hover:bg-primary/90 text-white text-xs md:text-base font-bold rounded-full flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-primary/30"
                      >
                        <Ticket size={16} className="md:w-5 md:h-5" />
                        ĐẶT VÉ
                      </button>
                      <button 
                        onClick={(e) => handleOpenTrailer(currentHero.trailer, e)}
                        className="px-4 md:px-8 py-2 md:py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs md:text-base font-bold rounded-full flex items-center gap-2 backdrop-blur-md transition-all hover:scale-105 border border-white/20"
                      >
                        <Play size={16} className="md:w-5 md:h-5 fill-current" />
                        TRAILER
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="absolute inset-0 bg-white/5 flex items-center justify-center">
              <p className="text-gray-500">Đang tải phim...</p>
            </div>
          )}

          {/* Slider Indicators */}
          <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 flex gap-2 md:gap-3 z-20">
            {heroMovies.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setHeroIndex(i)}
                className={`h-1 md:h-1.5 rounded-full transition-all duration-300 ${i === heroIndex ? 'w-6 md:w-10 bg-primary' : 'w-1.5 md:w-2.5 bg-white/30 hover:bg-white/50 cursor-pointer'}`}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4 right-2 md:right-4 flex justify-between pointer-events-none z-20">
            <button 
              onClick={prevHero}
              className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-primary text-white flex items-center justify-center backdrop-blur-md border border-white/10 transition-all pointer-events-auto"
            >
              <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
            </button>
            <button 
              onClick={nextHero}
              className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-primary text-white flex items-center justify-center backdrop-blur-md border border-white/10 transition-all pointer-events-auto"
            >
              <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Trailer Modal */}
      <AnimatePresence>
        {showTrailer && currentHero && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowTrailer(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-sm cursor-pointer"
          >
            <button 
              onClick={() => setShowTrailer(false)}
              className="fixed top-8 right-8 z-[210] w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md border border-white/10 transition-all shadow-xl"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl cursor-default"
            >
              <iframe
                src={trailerUrl}
                className="w-full h-full"
                title="Movie Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Movie Grid */}
      <div className="container-custom py-12">
        <div className="mb-10">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-1 md:mb-2">Phim đang chiếu</h2>
              <p className="text-xs md:text-sm text-gray-500">Khám phá những siêu phẩm điện ảnh mới nhất</p>
            </div>
          </div>

          {/* Filter Categories */}
          <div className="overflow-hidden cursor-grab active:cursor-grabbing">
            <motion.div 
              ref={categoryRef}
              drag="x"
              dragConstraints={categoryConstraints}
              dragElastic={0.1}
              className="flex gap-4 pb-4"
            >
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === cat 
                    ? "bg-primary text-white shadow-lg" 
                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredMovies.map((movie, index) => movie && (
            <motion.div 
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              onClick={() => handleMovieClick(movie.id)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3 shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                <img 
                  src={movie.poster} 
                  alt={movie.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 gap-3">
                  <button 
                    className="w-full py-2.5 bg-primary text-white font-bold rounded-full text-[10px] flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <Ticket size={14} />
                    MUA VÉ
                  </button>
                  <button 
                    onClick={(e) => handleOpenTrailer(movie.trailer, e)}
                    className="w-full py-2.5 bg-white/20 text-white font-bold rounded-full text-[10px] backdrop-blur-md flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 border border-white/30"
                  >
                    <Play size={14} className="fill-current" />
                    TRAILER
                  </button>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 backdrop-blur-md rounded-md flex items-center gap-1 border border-white/10">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span className="text-[10px] font-bold text-white">{movie.rating}</span>
                </div>

                {/* Category Tag */}
                <div className="absolute top-2 left-2 px-2 py-1 bg-primary/90 rounded-md">
                  <span className="text-[9px] font-bold text-white uppercase tracking-tighter">{movie.category}</span>
                </div>
              </div>

              <div className="px-1">
                <h3 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors line-clamp-2 leading-tight uppercase">
                  {movie.title}
                </h3>
                <div className="flex items-center justify-between text-[10px] text-gray-400 font-medium">
                  <span>{movie.duration}</span>
                  <span className="px-1.5 py-0.5 border border-gray-700 rounded text-gray-500">2D/3D</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upcoming Movies */}
      <div className="bg-white/5 py-20">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-1 md:mb-2">Sắp ra mắt</h2>
            <p className="text-xs md:text-sm text-gray-500">Những bộ phim được mong đợi nhất trong thời gian tới</p>
          </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingMoviesData.map((movie) => (
              <div 
                key={movie.id} 
                className="relative group overflow-hidden rounded-3xl aspect-[16/9] cursor-pointer"
                onClick={() => handleMovieClick(movie.id)}
              >
                <img 
                  src={movie.banner || movie.poster} 
                  alt={movie.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                {/* Countdown Overlay */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 shadow-xl">
                  <CountdownTimer releaseDate={movie.releaseDate!} />
                </div>

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <p className="text-primary font-bold text-[10px] mb-1 uppercase tracking-widest">Khởi chiếu: {movie.releaseDate}</p>
                    <h3 className="text-xl font-bold line-clamp-1">{movie.title}</h3>
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNotifyMe(movie.id);
                    }}
                    className={`px-4 py-2 rounded-full text-[10px] font-bold transition-all flex items-center gap-2 ${
                      currentUser && notifiedMovies.includes(movie.id)
                      ? "bg-green-500 text-white"
                      : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/30"
                    }`}
                  >
                    {currentUser && notifiedMovies.includes(movie.id) ? (
                      <>
                        <Check className="w-3 h-3" />
                        Đã đăng ký
                      </>
                    ) : (
                      <>
                        <Bell className="w-3 h-3" />
                        Nhận tin
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cinema Experience */}
      <div className="container-custom py-24">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">Trải nghiệm điện ảnh đẳng cấp</h2>
          <p className="text-xs md:text-sm text-gray-400">Chúng tôi mang đến cho bạn những công nghệ hiện đại nhất để mỗi giây phút tại rạp đều trở nên đáng nhớ.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { title: "Âm thanh Dolby Atmos", desc: "Hệ thống âm thanh vòm sống động, chân thực đến từng chi tiết.", icon: "🔊" },
            { title: "Màn hình IMAX", desc: "Kích thước khổng lồ, độ phân giải cực cao cho hình ảnh sắc nét.", icon: "📺" },
            { title: "Ghế ngồi Premium", desc: "Thiết kế công thái học, mang lại sự thoải mái tuyệt đối.", icon: "🛋️" }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 text-center hover:bg-white/10 transition-colors">
              <div className="text-5xl mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-white/5 py-16 md:py-24 mt-20">
        <div className="container-custom text-center max-w-2xl px-4">
          <h2 className="text-xl md:text-3xl font-bold mb-4">Bạn có muốn nhận thông báo khi có phim mới khởi chiếu</h2>
          <p className="text-gray-400 mb-8 md:mb-10 text-sm md:text-base">Nhận thông báo về các bộ phim mới nhất và ưu đãi độc quyền hàng tuần.</p>
          
          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-primary/10 border border-primary/20 p-6 md:p-8 rounded-3xl text-primary font-bold"
            >
              Bạn đã đăng ký thành công, chúng tôi sẽ nhắn tin cho bạn qua email khi có phim mới nhé. Cảm ơn bạn!
            </motion.div>
          ) : (
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}>
              <input 
                type="email" 
                placeholder="Email của bạn" 
                required
                className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-sm md:text-base"
              />
              <button className="btn px-8 py-4 whitespace-nowrap">Đăng ký ngay</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
