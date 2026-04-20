import React, { useEffect, useState } from 'react';
import { collection, query, where, orderBy, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Reservation } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';
import { Calendar, Clock, MapPin, XCircle, CheckCircle2, History } from 'lucide-react';

const MyReservations = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const q = query(
        collection(db, 'reservations'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reservation));
      setReservations(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [user]);

  const cancelReservation = async (id: string) => {
    if (!window.confirm('예약을 취소하시겠습니까?')) return;
    try {
      await updateDoc(doc(db, 'reservations', id), {
        status: 'cancelled',
        updatedAt: new Date()
      });
      fetchReservations();
    } catch (err) {
      console.error(err);
      alert('취소 중 오류가 발생했습니다.');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-md text-xs font-bold uppercase">대기 중</span>;
      case 'confirmed': return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-bold uppercase">확정</span>;
      case 'completed': return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs font-bold uppercase">완료</span>;
      case 'cancelled': return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-md text-xs font-bold uppercase">취소됨</span>;
      default: return null;
    }
  };

  if (!user) return null;

  return (
    <section id="my-bookings" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-1">
            <h2 className="text-3xl font-serif text-gray-900">내 예약 내역</h2>
            <p className="text-gray-500">예약 상태를 확인하고 관리할 수 있습니다.</p>
          </div>
          <button 
            onClick={fetchReservations}
            className="p-2 text-gray-400 hover:text-brand transition-colors"
          >
            <History size={20} />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin w-8 h-8 border-4 border-brand border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500 font-medium">로딩 중...</p>
          </div>
        ) : reservations.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <Calendar className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500 mb-6">아직 예약 내역이 없습니다.</p>
            <a href="#reserve" className="bg-brand text-white px-6 py-2 rounded-full font-bold">첫 예약하기</a>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {reservations.map((res) => (
                <motion.div
                  key={res.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow rounded-2xl p-6 relative"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <div className="text-brand font-bold text-sm">
                        {res.serviceType === 'regular' && '일반 청소'}
                        {res.serviceType === 'move-in' && '입주 청소'}
                        {res.serviceType === 'move-out' && '이사 청소'}
                        {res.serviceType === 'routine' && '정기 청소'}
                      </div>
                      <div className="text-xs text-gray-400">예약번호: {res.id.slice(0, 8)}...</div>
                    </div>
                    {getStatusBadge(res.status)}
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-600 gap-3">
                      <Calendar className="text-gray-400" size={16} />
                      <span className="font-medium">{res.date}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 gap-3">
                      <Clock className="text-gray-400" size={16} />
                      <span className="font-medium">{res.time}</span>
                    </div>
                    <div className="flex items-start text-sm text-gray-600 gap-3">
                      <MapPin className="text-gray-400 mt-1" size={16} />
                      <span className="leading-tight">{res.address}</span>
                    </div>
                  </div>

                  {res.status === 'pending' && (
                    <button 
                      onClick={() => cancelReservation(res.id)}
                      className="w-full flex items-center justify-center space-x-2 py-2 border border-red-100 text-red-600 rounded-xl hover:bg-red-50 transition-colors text-sm font-bold"
                    >
                      <XCircle size={16} />
                      <span>예약 취소</span>
                    </button>
                  )}
                  
                  {res.status === 'completed' && (
                    <div className="w-full flex items-center justify-center space-x-2 py-2 bg-green-50 text-green-700 rounded-xl text-sm font-bold">
                      <CheckCircle2 size={16} />
                      <span>청소가 완료되었습니다!</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyReservations;
