import './Order.css';
import { useNavigate } from 'react-router-dom';
import HeaderLogo from '/images/logo.png';

type OrderProps = {
  orderedItems: CartItem[];
  formData?: {
    name: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  }
  setFormData?: React.Dispatch<React.SetStateAction<{
    name: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  }>>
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


function Order({ orderedItems, formData, setFormData }: OrderProps) {

  const navigate = useNavigate();

  const total = orderedItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);


  return (
    <div className='order-wrapper'>

      <div className='order-page-header'>
        <div className='header-logo'>
          <img src={HeaderLogo} className='order-logo-image' onClick={() => {
            navigate('/')
            setFormData && setFormData({
              name: '',
              email: '',
              address: '',
              city: '',
              state: '',
              zip: '',
            })
          }} />
        </div>
        <div className='order-header-title'>Your Order</div>
      </div>
      <div className='order-page'>
        {
          orderedItems.length === 0 ? (
            <div className='no-orders'>No orders yet.</div>
          ) : (
            <div className='orders-container'>
              {orderedItems.map(item => (
                <div key={item.id} className='order-item'>
                  <div>
                    <img src={item.image} className='order-item-image' />
                  </div>
                  <div className='order-item-details'>
                    <div className='order-item-name'>{item.name}</div>
                    <div className='order-item-quantity'>Quantity: {item.quantity}</div>
                    <div className='order-item-price'>Price: ${item.price.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          )
        }

        {
          formData && (
            <div className='customer-info'>
              <div className='customer-information-header'>Customer Information</div>
              <div className='customer-information-name'>Name: {formData.name}</div>
              <div className='customer-information-email'>Email: {formData.email}</div>
              <div className='customer-information-address'>Address: {formData.address}, {formData.city}, {formData.state} {formData.zip}</div>
              <div className='total-price'>total price: {total}$</div>
            </div>
          )
        }

        <div className='back-to-main-page-button' onClick={
          () => {
            navigate('/')
            setFormData && setFormData({
              name: '',
              email: '',
              address: '',
              city: '',
              state: '',
              zip: '',
            })
          }
        }>Back To Main Page</div>

      </div>

    </div>
  )
}

export default Order;