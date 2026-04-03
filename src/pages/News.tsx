import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { news } from '../data';

export default function News() {
  const navigate = useNavigate();

  return (
    <div className="container-custom py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Hỗ trợ khách hàng</h1>
        <p className="text-gray-400">Giải đáp thắc mắc và hỗ trợ khách hàng</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {news.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-primary/30 transition-all cursor-pointer"
            onClick={() => navigate(`/news/${item.id}`)}
          >
            <div className="aspect-video overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {item.date}
                </span>
                <span className="flex items-center gap-1">
                  <User size={14} />
                  {item.author}
                </span>
              </div>
              <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">
                {item.title}
              </h2>
              <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                {item.desc}
              </p>
              <button className="flex items-center gap-2 text-primary font-bold text-sm hover:underline">
                ĐỌC TIẾP
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
