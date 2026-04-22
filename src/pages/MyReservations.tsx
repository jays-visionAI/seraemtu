import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './MyReservations.css';

interface ReservationData {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  date: string;
  time: string;
  partySize: number;
  name: string;
  phone: string;
  status: 'pending' | 'approved';
  createdAt: string;
}

const STORAGE_KEY = 'seraemaeul_reservations';

export default function MyReservations() {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState<ReservationData[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setReservations(JSON.parse(stored));
      } catch {
        setReservations([]);
      }
    }
  }, []);

  const filteredReservations = reservations.filter(r => {
    if (filter === 'all') return true;
    return r.status === filter;
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
  };

  const getStatusBadge = (status: 'pending' | 'approved') => {
    if (status === 'approved') {
      return <span className="status-badge approved">확정</span>;
    }
    return <span className="status-badge pending">대기중</span>;
  };

  const handleCancel = (id: string) => {
    if (window.confirm('예약을 취소하시겠습니까?')) {
      const updated = reservations.filter(r => r.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setReservations(updated);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('예약 기록을 삭제하시겠습니까?')) {
      const updated = reservations.filter(r => r.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setReservations(updated);
    }
  };

  if (reservations.length === 0) {
    return (
      <div className="my-reservations-page container">
        <div className="page-header">
          <h1>나의 예약</h1>
        </div>
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <h2>예약 내역이 없습니다</h2>
          <p>맛집을 탐색하고 예약을 신청해보세요!</p>
          <Link to="/" className="btn btn-primary">맛집 보러가기</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="my-reservations-page container">
      <div className="page-header">
        <h1>나의 예약</h1>
        <p className="subtitle">총 {reservations.length}건의 예약이 있습니다</p>
      </div>

      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          전체 ({reservations.length})
        </button>
        <button
          className={`filter-tab ${filter === 'approved' ? 'active' : ''}`}
          onClick={() => setFilter('approved')}
        >
          확정 ({reservations.filter(r => r.status === 'approved').length})
        </button>
        <button
          className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          대기중 ({reservations.filter(r => r.status === 'pending').length})
        </button>
      </div>

      <div className="reservations-list">
        {filteredReservations.map(reservation => (
          <div key={reservation.id} className="reservation-card">
            <div className="card-header">
              <div className="restaurant-info">
                <img 
                  src={reservation.restaurantImage} 
                  alt={reservation.restaurantName}
                  className="restaurant-thumb"
                />
                <div>
                  <h3 className="restaurant-name">{reservation.restaurantName}</h3>
                  {getStatusBadge(reservation.status)}
                </div>
              </div>
              <div className="card-actions">
                <button 
                  className="action-btn cancel"
                  onClick={() => handleDelete(reservation.id)}
                  title="삭제"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                </button>
              </div>
            </div>

            <div className="card-body">
              <div className="info-grid">
                <div className="info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  <span>{formatDate(reservation.date)}</span>
                </div>
                <div className="info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span>{reservation.time}</span>
                </div>
                <div className="info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                  <span>{reservation.partySize}명</span>
                </div>
              </div>

              <div className="customer-info">
                <span className="customer-name">{reservation.name}</span>
                <span className="customer-phone">{reservation.phone}</span>
              </div>
            </div>

            <div className="card-footer">
              <Link 
                to={`/restaurant/${reservation.restaurantId}`}
                className="btn btn-secondary btn-sm"
              >
                매장 보기
              </Link>
              {reservation.status === 'pending' && (
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={() => handleCancel(reservation.id)}
                >
                  예약 취소
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}