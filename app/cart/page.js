'use client';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem } from '../redux/slices/cartSlice';
import Image from 'next/image';

export default function CartPage() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  const removeFromCartHandler = (id) => {
    dispatch(removeItem(id));
  };

  return (
    <div>
      <h1>Cart</h1>
      {items.length === 0 ? (
        <div>Cart is empty</div>
      ) : (
        <div className="cart-grid">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} width={100} height={100} />
              <h2>{item.name}</h2>
              <p>${item.price}</p>
              <button onClick={() => removeFromCartHandler(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
