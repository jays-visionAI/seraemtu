import { categories } from '../types';
import './CategoryFilter.css';

interface Props {
  selectedCategory: string;
  selectedSubCategory: string;
  onCategoryChange: (category: string) => void;
  onSubCategoryChange: (subCategory: string) => void;
}

export default function CategoryFilter({
  selectedCategory,
  selectedSubCategory,
  onCategoryChange,
  onSubCategoryChange,
}: Props) {
  const currentCategory = categories.find(c => c.id === selectedCategory);

  return (
    <div className="category-filter">
      <div className="category-main">
        <button
          className={`category-btn ${!selectedCategory ? 'active' : ''}`}
          onClick={() => {
            onCategoryChange('');
            onSubCategoryChange('');
          }}
        >
          전체
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => {
              onCategoryChange(cat.id);
              onSubCategoryChange('');
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {selectedCategory && currentCategory && (
        <div className="category-sub">
          <button
            className={`sub-category-btn ${!selectedSubCategory ? 'active' : ''}`}
            onClick={() => onSubCategoryChange('')}
          >
            전체
          </button>
          {currentCategory.subCategories.map(sub => (
            <button
              key={sub}
              className={`sub-category-btn ${selectedSubCategory === sub ? 'active' : ''}`}
              onClick={() => onSubCategoryChange(sub)}
            >
              {sub}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}