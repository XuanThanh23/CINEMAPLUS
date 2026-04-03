import React from 'react';
import { motion } from 'motion/react';
import { Clapperboard, Monitor, Music, Users, Award, Heart, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Công Nghệ IMAX",
      desc: "Trải nghiệm hình ảnh sắc nét gấp 4 lần so với rạp chiếu phim thông thường."
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Âm Thanh Dolby Atmos",
      desc: "Hệ thống âm thanh vòm 360 độ chân thực, sống động đến từng chi tiết nhỏ nhất."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Ghế Ngồi Cao Cấp",
      desc: "Hệ thống ghế da cao cấp, có thể điều chỉnh độ nghiêng, mang lại sự thoải mái tuyệt đối."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Dịch Vụ Tận Tâm",
      desc: "Đội ngũ nhân viên chuyên nghiệp, luôn sẵn sàng hỗ trợ bạn có trải nghiệm tốt nhất."
    }
  ];

  const stats = [
    { label: "Năm kinh nghiệm", value: "5+" },
    { label: "Rạp tại Hà Nội", value: "1" },
    { label: "Khách hàng hài lòng", value: "1M+" },
    { label: "Giải thưởng uy tín", value: "5+" }
  ];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop" 
            alt="Cinema Background" 
            className="w-full h-full object-cover opacity-30 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/50 to-bg" />
        </div>
        
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              <Clapperboard size={14} />
              Về chúng tôi
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter italic uppercase">
              CINEMA <span className="text-primary">PLUS</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Nơi những câu chuyện trở nên sống động và cảm xúc được thăng hoa trên màn ảnh rộng.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom">
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold tracking-tight">Hành Trình Của Chúng Tôi</h2>
            <div className="space-y-4 text-gray-400 leading-relaxed text-lg">
              <p>
                Bắt đầu từ một rạp chiếu phim nhỏ tại Hà Nội vào năm 2021, <span className="text-primary font-bold">CINEMA PLUS</span> đã không ngừng phát triển để trở thành rạp chiếu phim hàng đầu tại Hà Nội.
              </p>
              <p>
                Sứ mệnh của chúng tôi không chỉ là trình chiếu những bộ phim bom tấn, mà còn là tạo ra một không gian văn hóa, nơi mọi người có thể kết nối, chia sẻ và tận hưởng những khoảnh khắc đáng nhớ bên người thân và bạn bè.
              </p>
              <p>
                Chúng tôi tin rằng mỗi bộ phim là một thế giới mới, và nhiệm vụ của chúng tôi là đưa bạn vào thế giới đó một cách trọn vẹn nhất.
              </p>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-primary font-bold">
                <ShieldCheck size={20} />
                <span>Uy tín</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-bold">
                <Award size={20} />
                <span>Chất lượng</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-bold">
                <Users size={20} />
                <span>Tận tâm</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2070&auto=format&fit=crop" 
                alt="Cinema Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-3xl -z-10" />
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Tại Sao Chọn CINEMA PLUS?</h2>
            <p className="text-gray-400">Chúng tôi mang đến những tiêu chuẩn quốc tế cho trải nghiệm điện ảnh của bạn</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-primary rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <motion.h3 
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-6xl font-black text-white mb-2"
                >
                  {stat.value}
                </motion.h3>
                <p className="text-white/70 font-bold uppercase tracking-widest text-xs md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
