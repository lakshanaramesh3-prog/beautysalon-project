'use client';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/slices/cartSlice';
import Image from 'next/image';

const products = [
  {
    id: 1,
    name: 'Nail Art',
    price: 1000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTweYPV0OWTPCYIczedl4Br4V63_lDbgUnyYw&s',
  },
  {
    id: 2,
    name: 'Hair Styling',
    price:  2500,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD3QEDU4BB4cCT-tmaCSa_wqYb_VDS1yR7xQ&s',
  },
  {
    id: 3,
    name: 'Brial Makeover',
    price: 5000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi_aBBWgKy_0ZSGoc_lA-4YP0pJtRH-BqArQ&s',
  },
  {
    id: 4,
    name: 'Saree Draping',
    price: 500,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAU0drI0A7x7bxdyZDFSR_W_eYTO-SIQO95Q&s',
  },
];

export default function ProductsPage() {
  const dispatch = useDispatch();

  const addToCartHandler = (product) => {
    dispatch(addItem(product));
  };

  return (
    <div>
      <h1>Products</h1>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} width={200} height={200} />
            <h2>{product.name}</h2>
            <p>${product.price}</p>
            <button onClick={() => addToCartHandler(product)}>BOOK NOW</button>
          </div>
        ))}
      </div>
    </div>
  );
}
