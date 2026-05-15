import { useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../store/cartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrease = () => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  const handleRemove = () => {
    dispatch(removeItem(item.id));
  };

  return (
    <li className="list-group-item">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <p className="mb-0 fw-bold">{item.name}</p>
          <p className="mb-0 text-muted">${item.price}</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-sm btn-secondary" onClick={handleDecrease}>-</button>
          <span>{item.quantity}</span>
          <button className="btn btn-sm btn-secondary" onClick={handleIncrease}>+</button>
          <button className="btn btn-sm btn-danger" onClick={handleRemove}>Remove</button>
        </div>
      </div>
    </li>
  );
}

export default CartItem;