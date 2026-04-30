import { useOrder } from "../context/OrderProvider";
import Order from "../pages/Order";
import Button from "./Button";
import OrdersItem from "./OrdersItem";

function Orders() {
  const { state } = useOrder();
  return (
    <div
      className="flex flex-col justify-around gap-5 py-4 text-slate-100
        sm:text-2xl md:grid md:grid-cols-2 md:gap-x-5 md:text-3xl lg:text-4xl"
    >
      {state.length === 0 ? (
        <h2 className="col-span-full grid place-items-center text-slate-900">
          You have not ordered anything
        </h2>
      ) : (
        state.map((el) => <OrdersItem state={el} key={el.orderId} />)
      )}
    </div>
  );
}

export default Orders;
