import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { news } from '../data';
import { Calendar, User, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = news.find(n => n.id === Number(id));

  if (!item) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Không tìm thấy tin tức</h2>
        <button onClick={() => navigate(-1)} className="btn">Quay lại danh sách</button>
      </div>
    );
  }

  return (
    <div className="container-custom py-12">
      <motion.button 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-400 hover:text-primary mb-8 transition-colors"
      >
        <ChevronLeft size={20} />
        Quay lại Hỗ trợ khách hàng
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{item.title}</h1>
        
        <div className="flex items-center gap-6 text-sm text-gray-400 mb-10 border-b border-white/10 pb-6">
          <span className="flex items-center gap-2">
            <Calendar size={18} className="text-primary" />
            {item.date}
          </span>
          <span className="flex items-center gap-2">
            <User size={18} className="text-primary" />
            Đăng bởi: {item.author}
          </span>
        </div>

        <div className="aspect-video w-full rounded-3xl overflow-hidden mb-12 shadow-2xl">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>

        <div 
          className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-6 text-lg"
          dangerouslySetInnerHTML={{ __html: item.content }}
        />
      </motion.div>
    </div>
  );
}
