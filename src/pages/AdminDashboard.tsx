import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

interface ReservationItem {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  date: string;
  time: string;
  partySize: number;
  name: string;
  phone: string;
  orderRequest?: string;
  status: 'pending' | 'approved';
  createdAt: string;
}

const STORAGE_KEY = 'seraemaeul_reservations';

export default function AdminDashboard() {
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('pending');
  const [selectedReservation, setSelectedReservation] = useState<ReservationItem | null>(null);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setReservations(JSON.parse(stored));
      } catch {
        setReservations([]);
      }
    }
  };

  const filteredReservations = reservations.filter(r => {
    if (filter === 'all') return true;
    return r.status === filter;
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      weekday: 'short'
    });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleApprove = (id: string) => {
    const updated = reservations.map(r => 
      r.id === id ? { ...r, status: 'approved' as const } : r
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setReservations(updated);
    setSelectedReservation(null);
  };

  const handleReject = (id: string) => {
    if (window.confirm('이 예약을 거절하시겠습니까?')) {
      const updated = reservations.filter(r => r.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setReservations(updated);
      setSelectedReservation(null);
    }
  };

  const pendingCount = reservations.filter(r => r.status === 'pending').length;
  const approvedCount = reservations.filter(r => r.status === 'approved').length;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="container">
          <h1>관리자 대시보드</h1>
          <p className="subtitle">서래미투 예약 관리</p>
        </div>
      </div>

      <div className="dashboard-content container">
        <div className="stats-row">
          <div className="stat-card pending">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">{pendingCount}</span>
              <span className="stat-label">대기중</span>
            </div>
          </div>
          <div className="stat-card approved">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">{approvedCount}</span>
              <span className="stat-label">확정</span>
            </div>
          </div>
          <div className="stat-card total">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">{reservations.length}</span>
              <span className="stat-label">전체</span>
            </div>
          </div>
        </div>

        <div className="filter-row">
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            대기중 ({pendingCount})
          </button>
          <button
            className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
            onClick={() => setFilter('approved')}
          >
            확정 ({approvedCount})
          </button>
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            전체 ({reservations.length})
          </button>
        </div>

        <div className="reservations-table">
          {filteredReservations.length === 0 ? (
            <div className="empty-table">
              <p>해당하는 예약이 없습니다</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>매장</th>
                  <th>예약 정보</th>
                  <th>고객</th>
                  <th>상태</th>
                  <th>관리</th>
                </tr>
              </thead>
              <tbody>
                {filteredReservations.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div className="restaurant-cell">
                        <img src={r.restaurantImage} alt={r.restaurantName} />
                        <span>{r.restaurantName}</span>
                      </div>
                    </td>
                    <td>
                      <div className="info-cell">
                        <span className="date">{formatDate(r.date)}</span>
                        <span className="time">{r.time}</span>
                        <span className="party">{r.partySize}명</span>
                      </div>
                    </td>
                    <td>
                      <div className="customer-cell">
                        <span className="name">{r.name}</span>
                        <span className="phone">{r.phone}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${r.status}`}>
                        {r.status === 'pending' ? '대기' : '확정'}
                      </span>
                    </td>
                    <td>
                      <div className="action-cell">
                        <button
                          className="action-btn view"
                          onClick={() => setSelectedReservation(r)}
                        >
                          상세
                        </button>
                        {r.status === 'pending' && (
                          <button
                            className="action-btn approve"
                            onClick={() => handleApprove(r.id)}
                          >
                            승인
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal */}
      {selectedReservation && (
        <div className="modal-overlay" onClick={() => setSelectedReservation(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>예약 상세</h2>
              <button className="modal-close" onClick={() => setSelectedReservation(null)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-section">
                <h3>매장 정보</h3>
                <div className="detail-row">
                  <img src={selectedReservation.restaurantImage} alt={selectedReservation.restaurantName} />
                  <div>
                    <strong>{selectedReservation.restaurantName}</strong>
                    <Link to={`/restaurant/${selectedReservation.restaurantId}`}>매장 보기</Link>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>예약 정보</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">날짜</span>
                    <span className="value">{formatDate(selectedReservation.date)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">시간</span>
                    <span className="value">{selectedReservation.time}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">인원</span>
                    <span className="value">{selectedReservation.partySize}명</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>고객 정보</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">이름</span>
                    <span className="value">{selectedReservation.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">연락처</span>
                    <span className="value">{selectedReservation.phone}</span>
                  </div>
                </div>
              </div>

              {selectedReservation.orderRequest && (
                <div className="detail-section">
                  <h3>주문/요청 사항</h3>
                  <p className="order-request">{selectedReservation.orderRequest}</p>
                </div>
              )}

              <div className="detail-section">
                <h3>상태</h3>
                <span className={`status-badge large ${selectedReservation.status}`}>
                  {selectedReservation.status === 'pending' ? '대기중' : '확정됨'}
                </span>
              </div>
            </div>
            <div className="modal-footer">
              {selectedReservation.status === 'pending' && (
                <>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleReject(selectedReservation.id)}
                  >
                    거절
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleApprove(selectedReservation.id)}
                  >
                    승인하기
                  </button>
                </>
              )}
              {selectedReservation.status === 'approved' && (
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedReservation(null)}
                >
                  닫기
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}