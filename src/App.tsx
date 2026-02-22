import './App.css'
import coffeeData from '../src/data/data.json'
import Product from './Product.tsx'
import { useState } from 'react';
import Cart from './Cart.tsx';
import { Route, Routes } from 'react-router-dom';
import Checkout from './Checkout.tsx';
import Order from './Order.tsx';
import HeaderLogo from '/images/logo.png';
import HeaderImage from '/images/bg-cafe.jpg';

// create a header component
// create a product component
// add responsive for mac and mobile

function App() {

  type Coffee = {
    id: number;
    name: string;
    image: string;
    price: number;
    rating: number | null;
    votes: number;
    soldOut: boolean;
    star: string;
    popular: boolean;
  };

  type CartItem = Coffee & {
    quantity: number;
  };

  const coffees: Coffee[] = coffeeData as Coffee[];

  const [cartOpen, setCartOpen] = useState(false);
  const [collection, setCollection] = useState('all');

  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const [orderedItems, setOrderedItems] = useState<CartItem[]>([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  });

  return (


    <Routes>
      <Route path='/' element={
        <div className='website-wrapper'>

          <div className='header'>
            <div className='header-logo'>
              <img src={HeaderLogo} className='logo-image' />
            </div>
            <div className='cart-button-container'>
              <div
                className='cart-button'
                onClick={(e) => {
                  e.stopPropagation();
                  setCartOpen(prev => !prev);
                }}
              >
                Cart
              </div>

              <Cart
                cartOpen={cartOpen}
                cartItems={cartItems}
                setCartItems={setCartItems}
                setCartOpen={setCartOpen}
              />
            </div>
            <img src={HeaderImage} className='header-image' />
          </div>

          <div className='website-content'>
            <div className='content-header'>
              <div className='content-header-title'>
                Our Collection
              </div>
              <div className='content-header-description'>
                introducing our Coffee Collection,
                a selection of unique coffees from different roast types and origins,
                expertly roasted in small batches and shipped fresh weekly.
              </div>

              <div className='content-header-buttons'>
                <button className='all-products-button' onClick={
                  () => {
                    setCollection('all');
                  }
                } style={
                  {
                    backgroundColor: collection === 'all' ? '#fff' : '#000',
                    color: collection === 'all' ? '#000' : '#fff',
                  }
                }>
                  All Products
                </button>
                <button className='available-now-button' onClick={
                  () => {
                    setCollection('available');
                  }
                } style={
                  {
                    backgroundColor: collection === 'available' ? '#fff' : '#000',
                    color: collection === 'available' ? '#000' : '#fff',
                  }
                }>
                  Available Now
                </button>
              </div>
            </div>

            <div className='website-content-products'>
              <Product coffees={coffees} collection={collection} setCartItems={setCartItems} />
            </div>
          </div>
        </div>
      } />

      <Route path='/checkout' element={<Checkout cartItems={cartItems} setCartItems={setCartItems} setOrderedItems={setOrderedItems} setFormData={setFormData} formData={formData} />} />
      <Route path='/order' element={<Order orderedItems={orderedItems} formData={formData} setFormData={setFormData} />} />
    </Routes>
  )
}

export default App
