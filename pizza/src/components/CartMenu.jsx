import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import Header from "./Header";
import CartItem from "./CartItem";
import Button from "./Button";

function CartMenu() {
  const navigate = useNavigate();
  const {
    cartedPizzas,
    clearTheCart,
    howManyInTheTotalCart,

    getTotalPrice,
  } = useCart();
  function onClickOrder() {
    navigate("/order");
  }
  return (
    <div className="md:px-2 lg:px-5">
      <Link to="/menu" className="inline-block italic text-violet-500">
        <div className="flex items-center gap-x-1 text-sm md:gap-x-2 md:text-xl">
          <span className="text-5xl">{`<`}</span>
          <span className="relative top-0.5">Go back to menu</span>
        </div>
      </Link>

      <Header>Your Cart</Header>
      <div className="flex flex-col gap-y-8 sm:gap-y-10 lg:gap-y-36">
        {cartedPizzas.map((el) => (
          <CartItem el={el} key={el.id} />
        ))}
        {howManyInTheTotalCart() !== 0 && (
          <>
            <div
              className="flex flex-grow items-center justify-around gap-x-4
                md:gap-x-8"
            >
              <div className="text-center">
                <span className="font-bold">{getTotalPrice()}</span> dollars
                total
              </div>
              <div className="flex gap-x-8">
                <Button type="secondary" onClick={onClickOrder}>
                  Order
                </Button>
                <Button type="big" onClick={clearTheCart}>
                  Clear Cart
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartMenu;
