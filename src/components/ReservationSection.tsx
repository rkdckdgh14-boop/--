import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ServiceType } from '../types';
import { Calendar as CalendarIcon, Clock, MapPin, Phone, User as UserIcon, MessageSquare, CheckCircle } from 'lucide-react';

const ReservationSection = () => {
  const { user, signIn } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    address: '',
    serviceType: 'regular' as ServiceType,
    date: '',
    time: '',
    requests: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const services = [
    { id: 'regular', name: '일반 청소', desc: '주 1회/격주 등 정기적인 관리' },
    { id: 'move-in', name: '입주 청소', desc: '새 집으로 이사 전 완벽 클리닝' },
    { id: 'move-out', name: '이사 청소', desc: '기존 거주지 전출 후 정리' },
    { id: 'routine', name: '정기 청소', desc: '사무실, 매장 등 계약 청소' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      signIn();
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      await addDoc(collection(db, 'reservations'), {
        ...formData,
        userId: user.uid,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSuccess(true);
      setFormData({
        name: '',
        contact: '',
        address: '',
        serviceType: 'regular',
        date: '',
        time: '',
        requests: ''
      });
    } catch (err: any) {
      console.error(err);
      setError('예약 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="reserve" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 bg-brand/10 text-brand rounded-full mb-4">
              <CheckCircle size={60} />
            </div>
            <h2 className="text-4xl font-serif text-gray-900">예약이 성공적으로 완료되었습니다!</h2>
            <p className="text-xl text-gray-600">청소 매니저가 확인 후 곧 연락드리겠습니다.</p>
            <button 
              onClick={() => setSuccess(false)}
              className="mt-8 bg-brand text-white px-8 py-3 rounded-full font-bold hover:bg-brand-dark transition-colors"
            >
              추가 예약하기
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="reserve" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-serif text-gray-900">1분 만에 예약하고 <br className="md:hidden" /> <span className="text-brand">집안일 스트레스</span> 끝내세요</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">원하는 날짜와 시간을 선택하시면 전문 매니저가 직접 방문합니다.</p>
          </div>

          <div className="bg-white rounded-[2rem] shadow-xl shadow-brand/5 border border-gray-100 overflow-hidden">
            <div className="grid md:grid-cols-5 h-full">
              <div className="md:col-span-2 bg-brand p-12 text-white space-y-8">
                <h3 className="text-2xl font-serif">상담 및 문의</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="mt-1 flex-shrink-0" size={20} />
                    <div>
                      <div className="font-bold text-lg">1588-0000</div>
                      <div className="text-sm opacity-80 text-brand-light">오전 9시 - 오후 6시 (연중무휴)</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <MessageSquare className="mt-1 flex-shrink-0" size={20} />
                    <div>
                      <div className="font-bold text-lg">카카오톡 상담</div>
                      <div className="text-sm opacity-80 text-brand-light">@에코청소 친구 추가</div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-12 border-t border-white/20">
                  <h4 className="font-bold mb-4 italic text-brand-light">Special Offer</h4>
                  <p className="text-sm leading-relaxed opacity-90">
                    지금 첫 예약 시 <strong>10% 할인</strong> 혜택을 드립니다. <br />
                    회원가입 후 간편하게 혜택을 받으세요!
                  </p>
                </div>
              </div>

              <div className="md:col-span-3 p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {!user && (
                    <div className="bg-brand-light border border-brand/20 p-4 rounded-xl text-center mb-6">
                      <p className="text-brand-dark text-sm font-medium mb-3">예약을 위해 로그인이 필요합니다.</p>
                      <button 
                        type="button"
                        onClick={signIn}
                        className="bg-brand text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-brand-dark transition-colors"
                      >
                        구글 로그인하고 예약하기
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                        <UserIcon size={14} /> 성함
                      </label>
                      <input 
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="홍길동"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                        <Phone size={14} /> 연락처
                      </label>
                      <input 
                        required
                        type="tel"
                        value={formData.contact}
                        onChange={(e) => setFormData({...formData, contact: e.target.value})}
                        placeholder="010-0000-0000"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <MapPin size={14} /> 주소
                    </label>
                    <input 
                      required
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      placeholder="서울시 강남구..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">서비스 종류</label>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                      {services.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setFormData({...formData, serviceType: s.id as ServiceType})}
                          className={`p-3 text-left rounded-xl border transition-all ${
                            formData.serviceType === s.id 
                            ? 'bg-brand/10 border-brand text-brand shadow-sm ring-1 ring-brand' 
                            : 'bg-white border-gray-200 text-gray-600 hover:border-brand/40'
                          }`}
                        >
                          <div className="text-sm font-bold">{s.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                        <CalendarIcon size={14} /> 방문 날짜
                      </label>
                      <input 
                        required
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                        <Clock size={14} /> 방문 시간
                      </label>
                      <select 
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                      >
                        <option value="">선택해주세요</option>
                        <option value="09:00">09:00</option>
                        <option value="10:00">10:00</option>
                        <option value="11:00">11:00</option>
                        <option value="13:00">13:00</option>
                        <option value="14:00">14:00</option>
                        <option value="15:00">15:00</option>
                        <option value="16:00">16:00</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">추가 요청사항</label>
                    <textarea 
                      value={formData.requests}
                      onChange={(e) => setFormData({...formData, requests: e.target.value})}
                      placeholder="특이사항이나 집중 청소가 필요한 구역을 적어주세요."
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>

                  {error && <p className="text-red-500 text-sm italic">{error}</p>}

                  <button 
                    disabled={loading || !user}
                    type="submit"
                    className={`w-full py-4 rounded-full text-white text-lg font-bold shadow-lg shadow-brand/20 transition-all ${
                      loading || !user ? 'bg-gray-300 cursor-not-allowed' : 'bg-brand hover:bg-brand-dark transform hover:-translate-y-0.5'
                    }`}
                  >
                    {loading ? '처리 중...' : '지금 바로 예약하기'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
