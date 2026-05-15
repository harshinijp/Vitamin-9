import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';
import CartItem from './CartItem';

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="mb-0">Cart ({totalQuantity} items)</h5>
      </div>
      <div className="card-body p-0">
        {items.length === 0 ? (
          <p className="text-muted p-3 mb-0">Your cart is empty</p>
        ) : (
          <>
            <ul className="list-group list-group-flush">
              {items.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
            <div className="p-3">
              <p className="fw-bold">Total: ${totalPrice.toFixed(2)}</p>
              <button className="btn btn-danger w-100" onClick={handleClearCart}>
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;