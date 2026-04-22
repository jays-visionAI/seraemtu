import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import restaurants from '../data/restaurants.json';
import type { Restaurant } from '../types';
import './Reservation.css';

const TIME_SLOTS = [
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '17:00', '17:30', '18:00', '18:30', '19:00',
  '19:30', '20:00', '20:30', '21:00'
];

interface ReservationResult {
  status: 'success' | 'pending';
  message: string;
}

export default function Reservation() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const restaurant = (restaurants as Restaurant[]).find(r => r.id === id);

  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderRequest, setOrderRequest] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<ReservationResult | null>(null);

  if (!restaurant) {
    return (
      <div className="reservation-page container">
        <div className="not-found">
          <h2>맛집을 찾을 수 없습니다</h2>
          <Link to="/" className="btn btn-primary">홈으로 돌아가기</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Determine approval status (simplified auto-approval logic)
    // Auto-approve: weekday lunch (11-14), weekday dinner before 19:00
    const selectedDate = new Date(date);
    const dayOfWeek = selectedDate.getDay();
    const isWeekday = dayOfWeek !== 0 && dayOfWeek !== 6;
    const isLunchTime = time >= '11:00' && time <= '14:00';
    const isEarlyDinner = time >= '17:00' && time < '19:00';
    const isAutoApproved = isWeekday && (isLunchTime || isEarlyDinner);

    setIsSubmitting(false);
    setResult({
      status: isAutoApproved ? 'success' : 'pending',
      message: isAutoApproved 
        ? '예약이 완료되었습니다!'
        : '예약 신청이 완료되었습니다. 관리자 승인 후 확정 안내 드리겠습니다.',
    });
  };

  if (result) {
    return (
      <div className="reservation-page container">
        <div className={`result-card ${result.status === 'success' ? 'success' : 'pending'}`}>
          <div className="result-icon">
            {result.status === 'success' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            )}
          </div>
          <h2>{result.status === 'success' ? '예약 완료!' : '예약 신청 완료'}</h2>
          <p>{result.message}</p>
          <div className="result-summary">
            <div><strong>{restaurant.name}</strong></div>
            <div>{date} {time}</div>
            <div>{partySize}명</div>
          </div>
          <div className="result-actions">
            <button onClick={() => navigate('/')} className="btn btn-primary">
              홈으로 이동
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reservation-page container">
      <div className="reservation-header">
        <Link to={`/restaurant/${restaurant.id}`} className="back-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          뒤로가기
        </Link>
        <h1>예약하기</h1>
        <div className="restaurant-info">
          <img src={restaurant.imageUrl} alt={restaurant.name} />
          <div>
            <h2>{restaurant.name}</h2>
            <p>{restaurant.address}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="reservation-form">
        <div className="form-section">
          <h3>예약 정보</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">예약 날짜</label>
              <input
                type="date"
                className="form-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">예약 시간</label>
              <select 
                className="form-input"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              >
                <option value="">시간 선택</option>
                {TIME_SLOTS.map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">예약 인원</label>
            <div className="party-size-selector">
              <button
                type="button"
                onClick={() => setPartySize(Math.max(1, partySize - 1))}
                className="qty-btn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <span className="qty-display">{partySize}명</span>
              <button
                type="button"
                onClick={() => setPartySize(Math.min(20, partySize + 1))}
                className="qty-btn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>연락처 정보</h3>
          
          <div className="form-group">
            <label className="form-label">이름</label>
            <input
              type="text"
              className="form-input"
              placeholder="예약자 이름을 입력해주세요"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">연락처</label>
            <input
              type="tel"
              className="form-input"
              placeholder="010-0000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">주문/요청 사항 (선택)</label>
            <textarea
              className="form-input form-textarea"
              placeholder="테이블 위치, 음식 알레르기, 특별 요청 등"
              value={orderRequest}
              onChange={(e) => setOrderRequest(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <div className="form-notice">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          <div>
            <strong>예약 안내</strong>
            <p>예약 확정 여부는 입력하신 정보에 따라 자동 또는 관리자 확인 후 결정됩니다.</p>
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary btn-lg submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner"></span>
              처리 중...
            </>
          ) : (
            '예약 신청하기'
          )}
        </button>
      </form>
    </div>
  );
}