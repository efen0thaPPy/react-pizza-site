import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

const OrderContext = createContext();

function OrderProvider({ children }) {
  const [currentTime, setCurrentTime] = useState();

  function reducer(state, action) {
    switch (action.type) {
      case "addOrder": {
        const date = new Date();
        date.setSeconds(
          date.getSeconds() +
            30 *
              action.payload.cartedPizzas.reduce(
                (acc, el) => acc + el.quantity,
                0,
              ),
        );

        return [
          ...state,
          {
            premium: false,
            pizzas: action.payload.cartedPizzas,
            orderId: action.payload.orderId,
            orderTime: date,
            hasArrived: false,
            premiumFee: 2,
            canPremium: true,
          },
        ];
      }
      case "setPremium":
        return state.map((el) => {
          if (
            !el.premium &&
            el.orderId === action.payload &&
            el.orderTime - currentTime > 7500
          )
            return {
              ...el,
              premium: true,
              orderTime: new Date(
                currentTime.getTime() + (el.orderTime - currentTime) / 2,
              ),
            };
          else return el;
        });
      case "timeIsUp":
        return state.map((el) => {
          if (el.orderId === action.payload) return { ...el, hasArrived: true };
          else return el;
        });

      case "disablePremium":
        return state.map((el) => {
          if (el.orderId === action.payload)
            return { ...el, canPremium: false };
          else return el;
        });

      default:
        console.log("wrong naming");
        return state;
    }
  }
  const [state, dispatch] = useReducer(reducer, []);

  console.log(state);

  function fetchById(orderId) {
    return state.find((el) => el.orderId == orderId);
  }

  useEffect(() => {
    if (state.length === 0) return;
    const id = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      checkIfArrived(now);
    }, 1000);
    function checkIfArrived(now) {
      state.forEach((el) => {
        if (now > el.orderTime && !el.hasArrived)
          dispatch({ type: "timeIsUp", payload: el.orderId });

        if (el.canPremium && el.orderTime - now < 7500)
          dispatch({ type: "disablePremium", payload: el.orderId });
      });
    }
    return () => clearInterval(id);
  }, [state]);

  return (
    <OrderContext.Provider value={{ state, currentTime, fetchById, dispatch }}>
      {children}
    </OrderContext.Provider>
  );
}
function useOrder() {
  return useContext(OrderContext);
}
// eslint-disable-next-line react-refresh/only-export-components
export { OrderProvider, useOrder };
