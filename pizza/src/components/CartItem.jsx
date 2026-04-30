import { useCart } from "../context/CartProvider";
import Button from "./Button";

function CartItem({ el }) {
  const { changeTheQuantity } = useCart();
  return (
    <div
      className="grid grid-cols-3 items-center gap-x-2 divide-slate-300
        rounded-xl border-2 text-center md:grid-cols-4 lg:py-5"
    >
      <span className="p-1 italic tracking-wider">
        {el.quantity} x {el.name}
      </span>
      <div className="hidden md:block">
        {el.ingredients.map((el) => (
          <span className="text-lg italic lg:text-xl xl:text-2xl">{el} </span>
        ))}
      </div>
      <div className="flex items-center justify-center gap-x-4">
        <Button type="small" onClick={() => changeTheQuantity(el.id, -1)}>
          -
        </Button>
        <span>{el.quantity}</span>
        <Button type="small" onClick={() => changeTheQuantity(el.id, +1)}>
          +
        </Button>
      </div>
      <span className="">{el.unit} dollars</span>
    </div>
  );
}

export default CartItem;
