import React, {useContext} from 'react'
import {CartContext} from './CartContext'

const DishCard = ({dish}) => {
  const {cartItems, addItem, removeItem} = useContext(CartContext)

  const count = cartItems[dish.dish_id] || 0

  return (
    <div className="dish-card">
      <h3>{dish.dish_name}</h3>

      <p>
        {dish.dish_currency} {dish.dish_price}
      </p>

      <p>{dish.dish_description}</p>

      <p>{dish.dish_calories} calories</p>

      {!dish.dish_Availability && <p>Not available</p>}

      {dish.dish_Availability && (
        <div>
          <button onClick={() => removeItem(dish.dish_id)}>-</button>

          <p>{count}</p>

          <button onClick={() => addItem(dish.dish_id)}>+</button>
        </div>
      )}

      {dish.addonCat?.length > 0 && (
        <p>Customizations available</p>
      )}

      <img src={dish.dish_image} alt={dish.dish_name} />
    </div>
  )
}

export default DishCard