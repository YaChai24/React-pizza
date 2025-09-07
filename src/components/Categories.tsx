import React from 'react';

type CategoriesPropsType = {
  value: number;
  onChangeCategories: (index: number) => void;
}

const categories = [
  'Все',
  'Мясные',
  'Вегетарианская',
  'Гриль',
  'Острые',
  'Закрытые'
  ]
  
export const Categories: React.FC<CategoriesPropsType> = React.memo(({ value, onChangeCategories }) => { 
    return (
    <div className="categories">
      <ul>
        {categories.map((categoriesName, i) => <li key={i} onClick={() => onChangeCategories(i)}  className={value === i ? 'active' : ''}>{categoriesName}</li>)}
      </ul>
    </div>
  );  
})
