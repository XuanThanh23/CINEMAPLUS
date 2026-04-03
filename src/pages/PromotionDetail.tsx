import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { promotions } from '../data';
import { Gift, Calendar, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';

export default function PromotionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = promotions.find(p => p.id === Number(id));

  if (!item) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Không tìm thấy khuyến mãi</h2>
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
        Quay lại khuyến mãi
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
        >
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-xl text-sm font-bold mb-6">
            <Gift size={18} />
            ƯU ĐÃI ĐẶC BIỆT
          </div>
          
          <h1 className="text-4xl font-bold mb-4 leading-tight">{item.title}</h1>
          
          <div className="flex items-center gap-2 text-gray-400 mb-8">
            <Calendar size={18} />
            {item.date}
          </div>

          <div 
            className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-4 text-lg bg-white/5 p-8 rounded-3xl border border-white/10"
            dangerouslySetInnerHTML={{ __html: item.content }}
          />

          <button 
            onClick={() => navigate('/')}
            className="btn w-full mt-8 py-4 text-lg"
          >
            ĐẶT VÉ NGAY ĐỂ NHẬN ƯU ĐÃI
          </button>
        </motion.div>
      </div>
    </div>
  );
}
