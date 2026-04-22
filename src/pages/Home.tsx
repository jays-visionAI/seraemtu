import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import CategoryFilter from '../components/CategoryFilter';
import restaurants from '../data/restaurants.json';
import { Restaurant } from '../types';
import './Home.css';

export default function Home() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('');

  const searchQuery = searchParams.get('search') || '';

  const filteredRestaurants = useMemo(() => {
    return (restaurants as Restaurant[]).filter(restaurant => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          restaurant.name.toLowerCase().includes(query) ||
          restaurant.subCategory.toLowerCase().includes(query) ||
          restaurant.address.toLowerCase().includes(query) ||
          restaurant.menu.some(m => m.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }

      // Category filter
      if (selectedCategory && restaurant.category !== selectedCategory) {
        return false;
      }

      // Sub-category filter
      if (selectedSubCategory && restaurant.subCategory !== selectedSubCategory) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedSubCategory]);

  return (
    <div className="home-page container">
      <div className="page-header">
        <h1 className="page-title">
          {searchQuery ? `"${searchQuery}" 검색 결과` : '서래미투 맛집'}
        </h1>
        <p className="page-subtitle">
          {searchQuery 
            ? `${filteredRestaurants.length}개의 맛집을 찾았습니다`
            : '다양한 음식점을 탐색하고 예약을 신청하세요'}
        </p>
      </div>

      <CategoryFilter
        selectedCategory={selectedCategory}
        selectedSubCategory={selectedSubCategory}
        onCategoryChange={setSelectedCategory}
        onSubCategoryChange={setSelectedSubCategory}
      />

      {filteredRestaurants.length > 0 ? (
        <div className="restaurant-grid grid grid-4">
          {filteredRestaurants.map((restaurant, index) => (
            <div 
              key={restaurant.id} 
              className="animate-slide-up" 
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <RestaurantCard restaurant={restaurant} />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <h3>검색 결과가 없습니다</h3>
          <p>다른 키워드로 검색하거나 카테고리를 변경해보세요</p>
        </div>
      )}
    </div>
  );
}