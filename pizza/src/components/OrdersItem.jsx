import { useNavigate } from "react-router-dom";
import Button from "./Button";

function OrdersItem({ state }) {
  const { orderId, hasArrived, premium } = state;
  const navigate = useNavigate();
  function onClick() {
    navigate(`/order/${orderId}`);
  }
  return (
    <button onClick={onClick} className="bg-stone-800 hover:bg-stone-500">
      <div
        className="flex items-center justify-around gap-x-2 py-2 md:p-4 lg:p-6"
      >
        <h2>ORDER ID: {orderId}</h2>
        <div className="flex gap-x-4">
          {premium && <Button type="premiumActive">Premium </Button>}
          {hasArrived ? (
            <Button type="arrived">Arrived</Button>
          ) : (
            <Button type="shipping">Shipping</Button>
          )}
        </div>
      </div>
    </button>
  );
}

export default OrdersItem;
