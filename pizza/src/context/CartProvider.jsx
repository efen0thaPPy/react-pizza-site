import { useContext } from "react";
import { createContext, useState } from "react";

const CartContext = createContext();
function CartProvider({ children }) {
  const [cartedPizzas, setCartedPizzas] = useState([]);

  function isInTheCart(pizza) {
    return cartedPizzas.find((el) => el.id === pizza.id);
  }
  function howManyInTheCart(pizza) {
    return cartedPizzas.find((el) => el.id === pizza.id).quantity;
  }
  function howManyInTheTotalCart() {
    return cartedPizzas.reduce((acc, el) => el.quantity + acc, 0);
  }
  function clearTheCart() {
    setCartedPizzas([]);
  }
  function changeTheQuantity(id, transaction) {
    setCartedPizzas(
      cartedPizzas.map((el) =>
        el.id === id ? { ...el, quantity: el.quantity + transaction } : el,
      ),
    );
    console.log("vete");
  }

  function addToCart(pizza, transaction) {
    const cartPizza = {
      id: pizza.id,
      name: pizza.name,
      quantity: transaction,
      unit: pizza.unitPrice,
      ingredients: pizza.ingredients,
    };

    const foundPizza = isInTheCart(cartPizza);
    foundPizza
      ? setCartedPizzas(
          cartedPizzas
            .map((el) => {
              if (el === foundPizza)
                return { ...el, quantity: el.quantity + cartPizza.quantity };
              else return el;
            })
            .filter((el) => el.quantity > 0),
        )
      : setCartedPizzas([...cartedPizzas, { ...cartPizza }]);

    console.log(getTotalPrice());
  }
  function getTotalPrice() {
    return cartedPizzas.reduce((acc, el) => el.unit * el.quantity + acc, 0);
  }

  return (
    <CartContext.Provider
      value={{
        addToCart,
        getTotalPrice,
        isInTheCart,
        howManyInTheCart,
        howManyInTheTotalCart,
        cartedPizzas,
        clearTheCart,
        changeTheQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
function useCart() {
  return useContext(CartContext);
}

export { CartProvider, useCart };
