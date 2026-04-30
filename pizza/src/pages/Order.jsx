import { useState } from "react";
import Button from "../components/Button";
import Header from "../components/Header";
import Input from "../components/Input";
import { useCart } from "../context/CartProvider";
import { useNavigate } from "react-router-dom";
import { useOrder } from "../context/OrderProvider";

function Order() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  const { dispatch } = useOrder();

  const { getTotalPrice, cartedPizzas } = useCart();

  function handleOrder(e) {
    e.preventDefault();
    if (name && address && phone) {
      const orderId = Date.now().toString().slice(-6);
      dispatch({ type: "addOrder", payload: { cartedPizzas, orderId } });
      navigate(`/order/${orderId}`);
    }
  }
  return (
    <>
      <div className="flex flex-col text-lg sm:text-xl md:text-2xl lg:text-3xl">
        <h1
          className="p-5 text-xl font-bold italic sm:text-2xl md:text-3xl
            lg:text-4xl"
        >
          Order from the random
        </h1>

        <div className>
          <form onSubmit={handleOrder} className="mb-5">
            <div className="p-3">
              <label className="font-medium">Name</label>
              <Input state={name} setState={setName}></Input>
            </div>

            <div className="p-3">
              <label className="font-medium">Address</label>
              <Input state={address} setState={setAddress}></Input>
            </div>

            <div className="p-3">
              <label className="font-medium">Phone</label>
              <Input state={phone} setState={setPhone}></Input>
            </div>
            <div className="mt-10">
              <Button type="secondary">Order from {getTotalPrice()}$</Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Order;
