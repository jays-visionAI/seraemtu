import { Link } from 'react-router-dom';
import { Restaurant } from '../types';
import './RestaurantCard.css';

interface Props {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: Props) {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card card">
      <div className="card-image-wrapper">
        <img 
          src={restaurant.imageUrl} 
          alt={restaurant.name}
          className="card-image"
          loading="lazy"
        />
        <div className="card-rating">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          <span>{restaurant.rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{restaurant.name}</h3>
          <span className="card-category">{restaurant.subCategory}</span>
        </div>
        <p className="card-description">{restaurant.description}</p>
        <div className="card-tags">
          {restaurant.parking && (
            <span className="tag tag-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>
              </svg>
              주차
            </span>
          )}
          {restaurant.room && (
            <span className="tag tag-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              룸
            </span>
          )}
        </div>
        <div className="card-footer">
          <span className="card-address">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {restaurant.address}
          </span>
        </div>
      </div>
    </Link>
  );
}