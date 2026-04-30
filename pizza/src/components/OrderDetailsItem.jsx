import { useParams } from "react-router-dom";
import { useOrder } from "../context/OrderProvider";
import Button from "./Button";

function OrderDetailsItem() {
  const { fetchById, currentTime, dispatch } = useOrder();
  const { orderId } = useParams();

  const state = fetchById(orderId);

  if (!state)
    return (
      <h2 className="o text-xl sm:text-2xl md:flex-row md:text-3xl lg:text-4xl">
        Order not found
      </h2>
    );

  const { orderTime, premium, hasArrived, pizzas, premiumFee, canPremium } =
    state;

  const dateTime = Math.max(0, orderTime - currentTime);
  const minute = String(Math.floor(dateTime / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((dateTime % 60000) / 1000)).padStart(
    2,
    "0",
  );

  const cost = pizzas.reduce((acc, el) => el.unit + acc, 0);
  const totalCost = cost + (premium ? premiumFee : 0);

  return (
    <div
      className="w-full text-xl outline-none sm:text-2xl md:flex-row md:text-3xl
        lg:text-4xl"
    >
      <div className="border-2 border-black p-4">
        <div className="flex items-center justify-between gap-x-4">
          <h2>Order ID #{orderId}</h2>
          <h2>{`${minute}:${seconds}`}</h2>
          <div className="gap-x-4">
            <div className="flex gap-x-4">
              {premium ? (
                <Button type="premiumActive">Premium </Button>
              ) : (
                canPremium && (
                  <Button
                    type="premiumInactive"
                    onClick={() =>
                      dispatch({ type: "setPremium", payload: orderId })
                    }
                  >
                    Add Premium
                  </Button>
                )
              )}
              {hasArrived ? (
                <Button type="arrived">Arrived</Button>
              ) : (
                <Button type="shipping">Shipping</Button>
              )}
            </div>
          </div>
        </div>

        <div
          className="flex flex-col gap-4 sm:grid sm:grid-cols-2 md:grid-cols-3"
        >
          {pizzas.map((el) => (
            <div
              className="mt-4 flex flex-col gap-y-2 border-2 border-gray-600
                p-4"
            >
              <h2 className="text-center">
                {el.quantity} x {el.name}
              </h2>
              <div>
                {el.ingredients.map((ing) => (
                  <span
                    className="italic text-slate-500 sm:text-xl md:text-2xl
                      lg:text-3xl"
                  >
                    {ing},{" "}
                  </span>
                ))}
              </div>
              <h2 className="text-center">{el.unit} dollars</h2>
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-5 flex flex-col gap-y-4 bg-gray-700 p-4 text-center
          text-slate-100"
      >
        <div className="tracking-wider">
          <h2>
            The cost of the order:
            <span className="font-medium text-yellow-500"> {cost}</span> dolars
          </h2>
          <h2>
            Premium fee:{" "}
            <span className="font-medium text-yellow-500">
              {premium ? premiumFee : 0}
            </span>{" "}
            dollars
          </h2>
        </div>
        <h2 class>
          Total cost: <span className="text-red-500">{totalCost}</span> dollars
        </h2>
      </div>
    </div>
  );
}

export default OrderDetailsItem;
