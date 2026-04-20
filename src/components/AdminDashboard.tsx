import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, getDocs, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Reservation, ReservationStatus } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, Phone, User, Trash2, CheckCircle, RefreshCcw, Filter, LayoutDashboard } from 'lucide-react';

const AdminDashboard = () => {
  const { isAdmin } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<ReservationStatus | 'all'>('all');

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'reservations'), orderBy('date', 'desc'));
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
    if (isAdmin) {
      fetchReservations();
    }
  }, [isAdmin]);

  const updateStatus = async (id: string, newStatus: ReservationStatus) => {
    try {
      await updateDoc(doc(db, 'reservations', id), {
        status: newStatus,
        updatedAt: new Date()
      });
      fetchReservations();
    } catch (err) {
      console.error(err);
      alert('상태 변경 실패');
    }
  };

  const deleteReservation = async (id: string) => {
    if (!window.confirm('정말로 삭제하시겠습니까? 데이터가 영구적으로 삭제됩니다.')) return;
    try {
      await deleteDoc(doc(db, 'reservations', id));
      fetchReservations();
    } catch (err) {
      console.error(err);
      alert('삭제 실패');
    }
  };

  const filtered = filterStatus === 'all' 
    ? reservations 
    : reservations.filter(r => r.status === filterStatus);

  if (!isAdmin) return null;

  const Stats = () => {
    const counts = reservations.reduce((acc, r) => {
      acc[r.status] = (acc[r.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const statCard = (label: string, count: number, color: string) => (
      <div className={`p-4 rounded-3xl bg-white border border-gray-100 shadow-sm flex flex-col justify-center`}>
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</div>
        <div className={`text-4xl font-serif font-bold ${color}`}>{count || 0}</div>
      </div>
    );

    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {statCard('신규/대기', counts['pending'], 'text-yellow-600')}
        {statCard('확정됨', counts['confirmed'], 'text-blue-600')}
        {statCard('완료', counts['completed'], 'text-brand')}
        {statCard('총 예약', reservations.length, 'text-gray-900')}
      </div>
    );
  }

  return (
    <section id="admin" className="py-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gray-900 text-white rounded-2xl flex items-center justify-center">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-serif text-gray-900">관리자 대시보드</h2>
              <p className="text-gray-500 text-sm">시스템의 모든 예약을 관리합니다.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            <button 
              onClick={fetchReservations}
              className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600"
            >
              <RefreshCcw size={18} />
            </button>
            <div className="flex bg-white border border-gray-200 rounded-xl p-1">
              {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilterStatus(tab as any)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                    filterStatus === tab 
                    ? 'bg-gray-900 text-white shadow-md' 
                    : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab === 'all' ? '전체' : tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Stats />

        {loading ? (
          <div className="bg-white rounded-3xl p-20 text-center border border-gray-100 italic text-gray-400">
            데이터를 불러오는 중...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center border border-gray-100 text-gray-400">
            해당되는 예약이 없습니다.
          </div>
        ) : (
          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">예약 정보</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">고객 및 요청</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">일시 및 장소</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase text-center">상태</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase text-right">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((res) => (
                  <tr key={res.id} className="hover:bg-gray-50/30 transition-colors group">
                    <td className="px-6 py-6">
                      <div className="font-bold text-gray-900">
                        {res.serviceType === 'regular' && '일반 청소'}
                        {res.serviceType === 'move-in' && '입주 청소'}
                        {res.serviceType === 'move-out' && '이사 청소'}
                        {res.serviceType === 'routine' && '정기 청소'}
                      </div>
                      <div className="text-[10px] font-mono text-gray-400 mt-1 uppercase tracking-tight">{res.id}</div>
                    </td>
                    <td className="px-6 py-6 max-w-xs">
                      <div className="flex items-center gap-2 mb-1">
                        <User size={14} className="text-gray-400" />
                        <span className="font-medium text-sm">{res.name}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <Phone size={14} className="text-gray-400" />
                        <span className="text-xs text-brand font-bold">{res.contact}</span>
                      </div>
                      <div className="text-xs text-gray-500 line-clamp-1 italic">"{res.requests || '없음'}"</div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar size={14} className="text-gray-400" />
                        <span className="text-xs font-bold">{res.date}</span>
                        <Clock size={14} className="text-gray-400 ml-1" />
                        <span className="text-xs font-bold">{res.time}</span>
                      </div>
                      <div className="flex items-start gap-2 max-w-[200px]">
                        <MapPin size={14} className="text-gray-400 mt-1 flex-shrink-0" />
                        <span className="text-xs text-gray-500 leading-tight">{res.address}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <select
                        value={res.status}
                        onChange={(e) => updateStatus(res.id, e.target.value as ReservationStatus)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-lg border-none outline-none ring-1 ring-gray-100 shadow-sm ${
                          res.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                          res.status === 'confirmed' ? 'bg-blue-50 text-blue-700' :
                          res.status === 'completed' ? 'bg-green-50 text-green-700' :
                          'bg-red-50 text-red-700'
                        }`}
                      >
                        <option value="pending">대기 중</option>
                        <option value="confirmed">확정</option>
                        <option value="completed">완료</option>
                        <option value="cancelled">취소</option>
                      </select>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {res.status !== 'completed' && (
                          <button 
                            onClick={() => updateStatus(res.id, 'completed' as any)}
                            className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                            title="완료 처리"
                          >
                            <CheckCircle size={18} />
                          </button>
                        )}
                        <button 
                          onClick={() => deleteReservation(res.id)}
                          className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                          title="삭제"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;
