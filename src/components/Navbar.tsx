import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Clapperboard, Search, User, LogOut, X, Facebook, Chrome as Google, Twitter, Check, Menu, Home } from 'lucide-react';
import { movies } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import AuthModal from './AuthModal';
import UserProfileSidebar from './UserProfileSidebar';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileSidebarOpen, setIsProfileSidebarOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      // Only update if the user data is different to avoid unnecessary re-renders
      setUser((prev: any) => {
        if (JSON.stringify(prev) === savedUser) return prev;
        return parsedUser;
      });
    } else {
      setUser(null);
    }
  }, [location]);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsProfileSidebarOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setIsProfileSidebarOpen(false);
    navigate('/');
  };

  const handleAuthSuccess = (userData: { name: string; email: string }) => {
    setUser(userData);
  };

  const filteredMovies = movies.filter(m => 
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Trang chủ', path: '/', icon: Home },
    { name: 'Lịch chiếu', path: '/showtimes' },
    { name: 'Hỗ trợ khách hàng', path: '/news' },
    { name: 'Khuyến mãi', path: '/promotions' },
    { name: 'Giới thiệu', path: '/about' },
  ];

  return (
    <>
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onSuccess={handleAuthSuccess}
      />

      <UserProfileSidebar 
        isOpen={isProfileSidebarOpen}
        onClose={() => setIsProfileSidebarOpen(false)}
        user={user}
        onLogout={handleLogout}
      />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Mobile Menu Overlay - Click to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] lg:hidden cursor-pointer"
            />
            
            {/* Mobile Menu Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] bg-zinc-900 z-[110] lg:hidden p-8 shadow-2xl border-l border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tighter">
                  <Clapperboard className="w-6 h-6" />
                  <span>CINEMA PLUS</span>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="mb-8 relative xl:hidden">
                <div className="relative group">
                  <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${searchQuery ? 'text-primary' : 'text-gray-500'}`} />
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm phim..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-10 py-3 text-sm focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-600"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {searchQuery && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 w-full mt-2 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 max-h-[300px] overflow-y-auto custom-scrollbar"
                    >
                      <div className="p-2">
                        {filteredMovies.length > 0 ? (
                          filteredMovies.map(movie => movie && (
                            <button 
                              key={movie.id}
                              onClick={() => {
                                navigate(`/movie/${movie.id}`);
                                setSearchQuery('');
                                setIsMenuOpen(false);
                              }}
                              className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-xl transition-all text-left"
                            >
                              <img src={movie.poster} alt={movie.title} className="w-10 h-14 object-cover rounded-lg shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="font-bold text-sm text-gray-200 truncate">{movie.title}</p>
                                <p className="text-[10px] text-gray-500">{movie.category}</p>
                              </div>
                            </button>
                          ))
                        ) : (
                          <p className="p-4 text-xs text-gray-500 text-center italic">Không tìm thấy phim</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={(e) => {
                      if (link.path === '/' && location.pathname === '/') {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                      setIsMenuOpen(false);
                    }}
                    className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      {link.icon && <link.icon size={20} className="text-primary" />}
                      {link.name}
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
                
                <div className="h-px bg-white/10 my-4" />
                
                {user ? (
                  <div className="space-y-6">
                    <button 
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsProfileSidebarOpen(true);
                      }}
                      className="flex items-center gap-3 w-full text-left"
                    >
                      <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                        <User className="w-5 h-5" />
                      </div>
                      <span className="font-bold">{user.name}</span>
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full py-4 bg-white/5 hover:bg-red-500/10 hover:text-red-500 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <LogOut size={20} />
                      Đăng xuất
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsAuthModalOpen(true);
                    }}
                    className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                  >
                    <User size={20} />
                    Đăng nhập
                  </button>
                )}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <header className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/10 h-[72px] flex items-center">
        <div className="max-w-[1200px] mx-auto w-full px-4 flex items-center justify-between">
          {/* Left Section: Logo */}
          <div className="flex items-center justify-start flex-none">
            <Link 
              to="/" 
              onClick={handleLogoClick}
              className="flex items-center gap-2 text-primary font-bold text-xl md:text-2xl tracking-tighter shrink-0"
            >
              <Clapperboard className="w-7 h-7 md:w-8 md:h-8" />
              <span className="hidden sm:inline">CINEMA PLUS</span>
            </Link>
          </div>

          {/* Center Section: Mobile Menu Button / Desktop Search */}
          <div className="flex items-center justify-center flex-[4]">
            {/* Mobile Menu Button - Only visible on small screens (< md) */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            >
              <Menu size={18} />
            </button>

            {/* Desktop Search - Visible on tablet and desktop (>= md) */}
            <div className="hidden md:block lg:hidden xl:block w-full max-w-7xl mx-2 relative">
              <div className="relative group">
                <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${searchQuery ? 'text-primary' : 'text-gray-500'}`} />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm phim..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full px-10 py-2.5 text-sm focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-600"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              
              <AnimatePresence>
                {searchQuery && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-full mt-3 bg-zinc-900/95 border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl z-50 max-h-[480px] overflow-y-auto custom-scrollbar"
                  >
                    <div className="p-2">
                      {filteredMovies.length > 0 ? (
                        <>
                          <div className="px-3 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest border-b border-white/5 mb-1">
                            Kết quả tìm kiếm ({filteredMovies.length})
                          </div>
                          {filteredMovies.map(movie => movie && (
                            <button 
                              key={movie.id}
                              onClick={() => {
                                navigate(`/movie/${movie.id}`);
                                setSearchQuery('');
                              }}
                              className="w-full flex items-center gap-4 p-2 hover:bg-white/5 rounded-xl transition-all group/item text-left"
                            >
                              <div className="relative w-12 h-16 shrink-0 overflow-hidden rounded-lg shadow-lg">
                                <img 
                                  src={movie.poster} 
                                  alt={movie.title} 
                                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-bold text-sm text-gray-200 group-hover/item:text-primary transition-colors whitespace-normal">
                                  {movie.title}
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-[10px] px-1.5 py-0.5 bg-white/5 rounded text-gray-400 font-medium">
                                    {movie.category}
                                  </span>
                                  <span className="text-[10px] text-primary font-bold">
                                    ★ {movie.rating}
                                  </span>
                                </div>
                              </div>
                              <div className="opacity-0 group-hover/item:opacity-100 -translate-x-2 group-hover/item:translate-x-0 transition-all text-primary">
                                <Search size={16} />
                              </div>
                            </button>
                          ))}
                        </>
                      ) : (
                        <div className="py-12 flex flex-col items-center justify-center text-center">
                          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 text-gray-600">
                            <Search size={24} />
                          </div>
                          <p className="text-sm text-gray-400 font-medium">Không tìm thấy phim nào</p>
                          <p className="text-xs text-gray-600 mt-1">Thử tìm kiếm với từ khóa khác</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Section: Nav Links, User & Tablet Menu */}
          <div className="flex items-center justify-end flex-none gap-2 md:gap-4 lg:gap-8">
            {/* Desktop Nav Links (>= lg) */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={(e) => {
                    if (link.path === '/' && location.pathname === '/') {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`text-sm font-medium hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            
            {/* User / Login Button */}
            {user ? (
              <button 
                onClick={() => setIsProfileSidebarOpen(true)}
                className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
              >
                <div className="w-9 h-9 bg-primary/20 rounded-full flex items-center justify-center text-primary border border-primary/20">
                  <User className="w-4 h-4" />
                </div>
                <span className="hidden lg:inline">{user.name}</span>
              </button>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)} 
                className="w-9 h-9 lg:w-auto lg:h-auto rounded-full lg:rounded-xl bg-primary flex items-center justify-center lg:px-4 lg:py-2 lg:gap-2 text-white shadow-lg shadow-primary/20"
              >
                <User className="w-4 h-4" />
                <span className="hidden lg:inline">Đăng nhập</span>
              </button>
            )}

            {/* Tablet Menu Button - Visible only on tablet (md to lg) */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="hidden md:flex xl:hidden w-9 h-9 rounded-full bg-white/5 items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/10"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
