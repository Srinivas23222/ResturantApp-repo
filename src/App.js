import React, {useEffect, useState} from 'react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishCard from './components/DishCard'
import {CartProvider} from './components/CartContext'
import './App.css'

const App = () => {
  const [data, setData] = useState([])
  const [activeTab, setActiveTab] = useState(null)
  const [restaurantName, setRestaurantName] = useState('')

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const json = await response.json()

      const restaurant = json[0]

      setRestaurantName(restaurant.restaurant_name) // ✅ FIX
      setData(restaurant.table_menu_list)
      setActiveTab(restaurant.table_menu_list[0].menu_category_id)
    }

    getData()
  }, [])

  const activeCategory = data.find(
    each => each.menu_category_id === activeTab,
  )

  return (
    <CartProvider>
      <Header restaurantName={restaurantName} />

      <CategoryTabs
        categories={data}
        active={activeTab}
        setActive={setActiveTab}
      />

      <div className="menu">
        {activeCategory?.category_dishes.map(dish => (
          <DishCard key={dish.dish_id} dish={dish} />
        ))}
      </div>
    </CartProvider>
  )
}

export default App