import './Cart.css';
import { MdDelete } from "react-icons/md"
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';

type CartProps = {
  cartOpen: boolean;
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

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

function Cart({ cartOpen, cartItems, setCartItems, setCartOpen }: CartProps) {

  const cartRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        cartRef.current &&
        !cartRef.current.contains(event.target as Node)
      ) {
        setCartOpen(false);
      }
    }

    if (cartOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [cartOpen]);

  const navigate = useNavigate();

  const total = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <>
      {
        cartOpen &&
        <div className='cart' onClick={(e) => e.stopPropagation()} ref={cartRef}>
          <div className='cart-items'>
            {cartItems.length === 0 && <div className='empty-cart'>Your cart is empty</div>}
            {
              cartItems.map((item) => {
                return (
                  <div className='cart-item' key={item.id}>
                    <img src={item.image} className='cart-item-image' />
                    <div className='cart-item-info'>
                      <div className='cart-item-name'>{item.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div className='cart-item-quantity'>{item.quantity}x</div>
                        <div className='cart-item-price'>${(item.price).toFixed(1)}</div>
                      </div>
                    </div>
                    <div className='cart-item-delete-button'>
                      <MdDelete className='delete-button' onClick={
                        () => {
                          setCartItems((prev) => prev.filter((cartItem) => cartItem.id !== item.id));
                        }
                      } />
                    </div>
                  </div>
                )
              })
            }
          </div>

          {
            cartItems.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                <div className='cart-total'>Total: ${total}</div>
                <div className='checkout-button' onClick={
                  () => {
                    navigate('/checkout');
                  }
                }>Checkout</div>
              </div>
            )
          }
        </div>
      }
    </>
  )
}

export default Cart;