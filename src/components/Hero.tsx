import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-brand-light">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-brand fill-current">
          <path d="M0 0 L100 0 L100 100 Z" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white border border-brand/20 rounded-full text-brand text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
              </span>
              <span>수도권 전지역 방문 가능</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif text-gray-900 leading-tight">
              청소는 맡기고, <br />
              <span className="text-brand italic">소중한 시간</span>은 <br />
              가족과 보내세요
            </h1>
            
            <p className="text-lg text-gray-600 font-sans max-w-xl leading-relaxed">
              에코 청소업체는 전문 교육을 받은 청소 매니저가 <br className="hidden md:block" />
              고객님의 집을 내 집처럼 꼼꼼하고 친환경적으로 관리합니다.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#reserve" 
                className="inline-flex items-center justify-center space-x-2 bg-brand text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-brand/20 hover:bg-brand-dark transition-all transform hover:-translate-y-1"
              >
                <span>지금 예약하기</span>
                <ArrowRight size={20} />
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-lg font-bold border-2 border-brand/20 text-brand bg-white hover:bg-brand-light transition-all"
              >
                서비스 안내
              </a>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-200">
              {[
                "전문 청소 매니저",
                "친환경 세제 사용",
                "예약 확인 100% 안내",
                "꼼꼼한 뒷정리"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle2 size={18} className="text-brand" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-3 transform transition-transform hover:rotate-0 duration-500">
              <img 
                src="https://picsum.photos/seed/cleaning-home/800/1000" 
                alt="Clean Home" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-12 text-white">
                <div className="text-4xl font-serif italic mb-2">"퇴근 후의 깨끗함"</div>
                <div className="text-lg opacity-90">당신의 삶의 질을 높이는 에코 청소</div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-brand-dark/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
