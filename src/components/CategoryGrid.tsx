import React from 'react';
import { CATEGORIES, CategoryId } from '../data/equipment';
import { CategoryIcon } from './CultIcons';

interface CategoryGridProps {
  selectedCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <section className="col-categories" aria-label="Workout Categories">
      <div className="category-grid" role="radiogroup" aria-label="Workout Category Selection">
        {CATEGORIES.map((category) => {
          const isSelected = category.id === selectedCategory;
          const words = category.label.split(' ');
          return (
            <button
              key={category.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`category-card ${isSelected ? 'category-card--selected' : ''}`}
              onClick={() => onSelectCategory(category.id)}
            >
              <div className="category-card-icon-wrap">
                <CategoryIcon id={category.id} />
              </div>
              <span className="category-card-label">
                {words.length === 2 ? (
                  <>
                    <span>{words[0]}</span>
                    <span>{words[1]}</span>
                  </>
                ) : (
                  category.label
                )}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
