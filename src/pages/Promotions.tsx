import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Gift, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { promotions } from '../data';

export default function Promotions() {
  const navigate = useNavigate();

  return (
    <div className="container-custom py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Khuyến Mãi Hấp Dẫn</h1>
        <p className="text-gray-400">Đừng bỏ lỡ những ưu đãi đặc biệt dành riêng cho bạn</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {promotions.map((promo, i) => (
          <motion.div 
            key={promo.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-primary/30 transition-all flex flex-col cursor-pointer"
            onClick={() => navigate(`/promotions/${promo.id}`)}
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img 
                src={promo.image} 
                alt={promo.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 p-2 bg-primary rounded-xl text-white">
                <Gift size={20} />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-xs text-primary font-bold mb-3">
                <Calendar size={14} />
                {promo.date}
              </div>
              <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">
                {promo.title}
              </h2>
              <p className="text-gray-400 text-sm mb-6 flex-1">
                {promo.desc}
              </p>
              <button className="btn py-2 px-6 w-full text-sm">
                XEM CHI TIẾT
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
