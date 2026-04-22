import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import restaurants from '../data/restaurants.json';
import { Restaurant } from '../types';
import './Detail.css';

interface MenuItemProps {
  item: string;
}

const MenuItem = ({ item }: MenuItemProps) => <span className="menu-item">{item}</span>;

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  
  const restaurant = useMemo(() => {
    return (restaurants as Restaurant[]).find(r => r.id === id);
  }, [id]);

  if (!restaurant) {
    return (
      <div className="detail-page container">
        <div className="not-found">
          <h2>맛집을 찾을 수 없습니다</h2>
          <Link to="/" className="btn btn-primary">홈으로 돌아가기</Link>
        </div>
      </div>
    );
  }

  const categoryName = restaurant.category === 'korean' ? '한식' 
    : restaurant.category === 'chinese' ? '중식' 
    : '양식';

  return (
    <div className="detail-page">
      <div className="detail-hero">
        <img src={restaurant.imageUrl} alt={restaurant.name} className="hero-image" />
        <div className="hero-overlay">
          <div className="hero-content container">
            <span className="hero-category">{categoryName} · {restaurant.subCategory}</span>
            <h1 className="hero-title">{restaurant.name}</h1>
            <div className="hero-rating">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span>{restaurant.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="detail-content container">
        <div className="detail-main">
          <section className="detail-section">
            <h2 className="section-title">가게 소개</h2>
            <p className="description">{restaurant.description}</p>
          </section>

          <section className="detail-section">
            <h2 className="section-title">메뉴</h2>
            <div className="menu-grid">
              {restaurant.menu.map((item: string, index: number) => (
                <MenuItem key={index} item={item} />
              ))}
            </div>
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="info-card">
            <h3 className="info-title">매장 정보</h3>
            <div className="info-list">
              <div className="info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <div>
                  <span className="info-label">주소</span>
                  <span className="info-value">{restaurant.address}</span>
                </div>
              </div>
              <div className="info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <div>
                  <span className="info-label">전화</span>
                  <span className="info-value">{restaurant.phone}</span>
                </div>
              </div>
              <div className="info-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <div>
                  <span className="info-label">영업시간</span>
                  <span className="info-value">{restaurant.hours}</span>
                </div>
              </div>
            </div>

            <div className="facility-badges">
              <span className={`facility-badge ${restaurant.parking ? 'active' : 'inactive'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>
                </svg>
                {restaurant.parking ? '주차 가능' : '주차 불가'}
              </span>
              <span className={`facility-badge ${restaurant.room ? 'active' : 'inactive'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
                {restaurant.room ? '룸 구비' : '룸 없음'}
              </span>
            </div>
          </div>

          <Link to={`/reservation/${restaurant.id}`} className="btn btn-primary btn-lg reserve-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            예약하기
          </Link>
        </aside>
      </div>
    </div>
  );
}