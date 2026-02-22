import './Product.css';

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

type ProductProps = {
  coffees: Coffee[];
  collection: string;
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

type CartItem = Coffee & {
  quantity: number;
};

function Product({ coffees, collection, setCartItems }: ProductProps) {
  return (
    <>
      {coffees
        .filter((coffee) => {
          if (collection === 'all') return true;
          if (collection === 'available') return !coffee.soldOut;
          return false;
        })
        .map((coffee) => (
          <div className='product-card' key={coffee.id}>
            <img src={coffee.image} className='product-image' />

            {!coffee.soldOut && (
              <div className='add-to-cart-button' onClick={
                () => {
                  setCartItems((prev) => {
                    const existingItem = prev.find((item) => item.id === coffee.id);

                    if (existingItem) {
                      return prev.map((item) =>
                        item.id === coffee.id
                          ? { ...item, quantity: item.quantity + 1 }
                          : item
                      );
                    }

                    return [...prev, { ...coffee, quantity: 1 }];
                  });
                }
              }>
                Add To Cart
              </div>
            )}

            {coffee.popular && (
              <div className='popularity'>Popular</div>
            )}



            <div className='product-info'>
              <div className='product-name'>{coffee.name}</div>
              <div className='product-price'>
                ${coffee.price.toFixed(2)}
              </div>
            </div>

            <div className='product-rating'>
              <div className='product-rating-stars'>
                <img src={coffee.star} />

                <div className='product-rating-points'>
                  {coffee.rating?.toFixed(1)}
                </div>

                <div className='product-rating-quantity'>
                  {coffee.votes === 0
                    ? 'No rating'
                    : `(${coffee.votes} votes)`}
                </div>
              </div>

              {coffee.soldOut && (
                <div className='sold-out'>Sold out</div>
              )}
            </div>
          </div>
        ))}
    </>
  );
}


export default Product;