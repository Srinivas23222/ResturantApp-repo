import React from 'react'

const CategoryTabs = ({categories, active, setActive}) => (
  <div className="tabs">
    {categories.map(cat => (
      <button
        key={cat.menu_category_id}
        onClick={() => setActive(cat.menu_category_id)}
      >
        {cat.menu_category} 
      </button>
    ))}
  </div>
)

export default CategoryTabs