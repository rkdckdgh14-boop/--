import React from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ReservationSection from './components/ReservationSection';
import MyReservations from './components/MyReservations';
import AdminDashboard from './components/AdminDashboard';
import { Star, ShieldCheck, Clock, CheckCircle, Leaf } from 'lucide-react';

const ServicesSection = () => (
  <section id="services" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif text-gray-900 mb-4">어떤 고민이 있으신가요?</h2>
        <p className="text-gray-600">청소 전문가가 상황에 맞는 솔루션을 제공합니다.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: "일반/정기 청소", desc: "바쁜 일상 속, 정기적인 방문으로 늘 쾌적한 주거 환경을 유지해드립니다.", icon: Clock },
          { title: "입주/이사 청소", desc: "새로운 시작의 설렘을 더해줄 완벽한 클리닝. 눈에 보이지 않는 미세먼지까지 제거합니다.", icon: Leaf },
          { title: "전문가 스페셜", desc: "주방 기름때, 욕실 곰팡이 등 부분별 집중 케어가 필요한 곳을 특별 관리합니다.", icon: Star },
        ].map((service, i) => (
          <div key={i} className="p-10 bg-brand-light rounded-[2.5rem] hover:bg-white hover:shadow-xl hover:shadow-brand/5 border border-transparent hover:border-brand/10 transition-all duration-300">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand mb-6 shadow-sm">
              <service.icon size={28} />
            </div>
            <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section id="about" className="py-24 bg-gray-900 text-white overflow-hidden relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="lg:flex items-center gap-20">
        <div className="lg:w-1/2 mb-12 lg:mb-0">
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
            내 가족이 머무는 공간, <br />
            <span className="text-brand">친환경 케어</span>로 지켜드립니다.
          </h2>
          <div className="space-y-6">
            {[
              { t: "100% 검증된 인력", d: "자체 교육 과정을 수료하고 신원이 확실한 전문가들만 방문합니다." },
              { t: "품질 보증 제도", d: "청소 완료 후 만족하지 못하신 경우, 24시간 내 요청 시 재방문 드립니다." },
              { t: "정액 요금제", d: "현장에서 추가 비용 요구 없는 투명하고 공정한 정찰제를 운영합니다." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1 bg-brand/20 p-2 rounded-lg text-brand h-fit"><CheckCircle size={20} /></div>
                <div>
                  <h4 className="text-lg font-bold mb-1">{item.t}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          <img src="https://picsum.photos/seed/clean1/400/500" className="rounded-3xl w-full aspect-[4/5] object-cover" referrerPolicy="no-referrer" alt="Clean 1" />
          <img src="https://picsum.photos/seed/clean2/400/500" className="rounded-3xl w-full aspect-[4/5] object-cover mt-8" referrerPolicy="no-referrer" alt="Clean 2" />
        </div>
      </div>
    </div>
    <div className="absolute top-0 right-0 w-1/3 h-full bg-brand/5 blur-3xl rounded-full"></div>
  </section>
);

const Footer = () => (
  <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-2 space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl italic">E</div>
            <span className="text-xl font-serif font-semibold text-brand-dark">에코 청소업체</span>
          </div>
          <p className="text-gray-500 max-w-sm leading-relaxed">
            깨끗한 환경이 삶의 질을 바꾼다는 믿음으로, <br />
            매일 성실하게 고객님의 주거 공간을 가꾸고 있습니다.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-6 font-serif underline decoration-brand underline-offset-4">서비스</h4>
          <ul className="space-y-3 text-gray-500 text-sm font-medium">
            <li><a href="#" className="hover:text-brand transition-colors">일시 청소</a></li>
            <li><a href="#" className="hover:text-brand transition-colors">정기 예약</a></li>
            <li><a href="#" className="hover:text-brand transition-colors">이사/입주 클리닝</a></li>
            <li><a href="#" className="hover:text-brand transition-colors">준공 청소</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-6 font-serif underline decoration-brand underline-offset-4">고객지원</h4>
          <ul className="space-y-3 text-gray-500 text-sm font-medium">
            <li><a href="#" className="hover:text-brand transition-colors">자주 묻는 질문</a></li>
            <li><a href="#" className="hover:text-brand transition-colors">이용 약관</a></li>
            <li><a href="#" className="hover:text-brand transition-colors">개인정보처리방침</a></li>
            <li><a href="#" className="hover:text-brand transition-colors">상담 문의</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium tracking-tight">
        <p>© 2026 에코 청소업체. All rights reserved.</p>
        <p>사업자등록번호: 000-00-00000 | 대표: 홍길동 | 서울특별시 강남구 에코대로 123</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <ServicesSection />
          <WhyUs />
          <ReservationSection />
          <MyReservations />
          <AdminDashboard />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
