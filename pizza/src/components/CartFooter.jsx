import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import Button from "./Button";

function CartFooter() {
  const { getTotalPrice } = useCart();

  return (
    <>
      <h3 className="text-slate-100">{getTotalPrice()} dollars</h3>

      <Button type="small">
        <Link to="/cart">Cart</Link>
      </Button>
    </>
  );
}

export default CartFooter;
