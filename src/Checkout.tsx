import './Checkout.css';
import { useNavigate } from 'react-router-dom';
import { MdRemoveShoppingCart } from "react-icons/md";
import HeaderLogo from '/images/logo.png';
import HeaderImage from '/images/bg-cafe.jpg';

type CheckoutProps = {
  cartItems: CartItem[];
  setCartItems?: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setOrderedItems?: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setFormData: React.Dispatch<React.SetStateAction<{
    name: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  }>>
  formData: {
    name: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  }
}

type CartItem = Coffee & {
  quantity: number;
};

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

function Checkout({ cartItems, setCartItems, setOrderedItems, setFormData, formData }: CheckoutProps) {

  const navigate = useNavigate();


  return (
    <div className='checkout-page'>
      <div className='checkout-header'>

        <img src={HeaderImage} className='checkout-header-image' />

        <div className='checkout-header-content'>
          <div className='header-logo'>
            <img src={HeaderLogo} className='checkout-logo-image' onClick={
              () => {
                navigate('/');
              }
            } />
          </div>

        </div>
      </div>

      <div className='checkout-content'>
        <div className='checkout-name'>Checkout</div>

        <div className='products-container'>
          {
            cartItems.map((item) => {
              return (
                <div className='checkout-product' key={item.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <img src={item.image} className='checkout-product-image' />
                    <div className='checkout-product-info'>
                      <div className='checkout-product-name'>{item.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div className='checkout-product-quantity'>{item.quantity}X</div>
                        <div className='checkout-product-price'>${(item.price).toFixed(1)}</div>
                      </div>
                    </div>
                  </div>

                  <div className='checkout-remove-item'><MdRemoveShoppingCart onClick={
                    () => {
                      setCartItems && setCartItems((prev) => prev.filter((cartItem) => cartItem.id !== item.id));
                    }
                  } /></div>
                </div>
              )
            })
          }
        </div>

        <div className='contact-information'>
          <form className='contact-information-form-container' onSubmit={
            (e) => {
              e.preventDefault();
              setCartItems && setCartItems([]);
              navigate('/order');
              setOrderedItems && setOrderedItems(cartItems);
            }
          } >
            <div className='contact-information-header'>Contact Information</div>
            <div className='contact-information-form'>
              <input value={formData.name} onChange={
                (e) => {
                  setFormData((prev) => ({ ...prev, name: e.target.value }));
                }
              } type='text' placeholder='Full Name' className='contact-information-input' required />

              <input value={formData.email} type='email' onChange={
                (e) => {
                  setFormData((prev) => ({ ...prev, email: e.target.value }));
                }
              } placeholder='Email' className='contact-information-input' required />

              <input value={formData.address} onChange={
                (e) => {
                  setFormData((prev) => ({ ...prev, address: e.target.value }));
                }
              } type='text' placeholder='Address' className='contact-information-input' required />

              <input value={formData.city} onChange={
                (e) => {
                  setFormData((prev) => ({ ...prev, city: e.target.value }));
                }
              } type='text' placeholder='City' className='contact-information-input' required />

              <input value={formData.state} onChange={
                (e) => {
                  setFormData((prev) => ({ ...prev, state: e.target.value }));
                }
              } type='text' placeholder='State' className='contact-information-input' required />

              <input value={formData.zip} onChange={
                (e) => {
                  setFormData((prev) => ({ ...prev, zip: e.target.value }));
                }
              } type='text' placeholder='Zip Code' className='contact-information-input' required />
            </div>

            <div className='contact-information-footer'>
              <div className='checkout-total'>Total: ${cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}</div>
              <button className='order-button' type='submit'>Order</button>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}

export default Checkout;
