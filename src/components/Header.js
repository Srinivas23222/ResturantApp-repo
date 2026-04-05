import React, {useContext} from 'react'
import {CartContext} from './CartContext'

const Header = ({restaurantName}) => {
  const {cartCount} = useContext(CartContext)

  return (
    <div className="header">
      <h1>{restaurantName}</h1> 
      <div>
        <p>My Orders</p>
        <p>{cartCount}</p> 
      </div>
    </div>
  )
}

export default Header