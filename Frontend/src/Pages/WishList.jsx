import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { moveToCart, removeFromWishList, selectWishListItems } from '../Redux/CartSlice'

const WishList = () => {
    const wishlistItem = useSelector(selectWishListItems)
    const dispatch = useDispatch()
  return (
   <>
    <div className='max-w-7xl mx-auto p-6 mt-5 border-b-2 pb-24'>
        <h1 className='text-3xl mb-3'>WishList</h1>
        {wishlistItem.length === 0 ? (
            <div className='flex flex-col items-center justify-center h-full'>
                <h1 className='text-2xl'>Your WishList is empty</h1>
            </div>
        ) : (
            wishlistItem.map((item) => (
                <div key={item.id} className='flex items-center border-b pb-4 mb-4 gap-5'>
                    <img src={item.image} alt={item.title} className='w-24 h-24 rounded-lg mr-4' />
                    <div className='flex-1'>
                        <h2 className='text-lg mb-2'>{item.title}</h2>
                        <p className='text-gray-600 text-sm'>₹ {item.price}</p>
                    </div>
                    <button onClick={()=>dispatch(moveToCart(item.id))} className='bg-customBrown text-white px-4 py-2 rounded-lg'>Move to Cart</button>
                    <button onClick={()=>dispatch(removeFromWishList(item))} className='bg-red-500 text-white px-4 py-2 rounded-lg'>Remove from WishList</button>
                </div>
            ))
        )}
    </div>
   </>
  )
}

export default WishList