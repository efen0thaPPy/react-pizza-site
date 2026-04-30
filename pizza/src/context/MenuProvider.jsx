import { createContext, useContext, useEffect, useReducer } from "react";

const API_URL = "https://react-fast-pizza-api.jonas.io/api";

const MenuContext = createContext();

function MenuProvider({ children }) {
  function reducer(state, action) {
    switch (action.type) {
      case "setPizzas":
        return { ...state, pizzas: action.payload.data, loading: false };
      case "loading":
        return { ...state, loading: true, error: "" };

      case "error":
        return { ...state, loading: false, error: action.payload };
    }
  }

  const initialState = {
    pizzas: [],
    loading: false,
    error: "",
  };

  const [{ pizzas, loading, error }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  useEffect(() => {
    async function fetchPizzas() {
      try {
        dispatch({ type: "loading" });
        const res = await fetch("https://react-fast-pizza-api.jonas.io/api");
        const data = await res.json();
        if (data.status !== "success") dispatch({ type: "error" });
        else dispatch({ type: "setPizzas", payload: data });
      } catch (ex) {
        dispatch({ type: "error", payload: ex.message });
      }
    }
    fetchPizzas();
  }, []);

  return (
    <MenuContext.Provider value={{ pizzas, loading, error }}>
      {children}
    </MenuContext.Provider>
  );
}
function useMenu() {
  const useContextMenu = useContext(MenuContext);
  return useContextMenu;
}
// eslint-disable-next-line react-refresh/only-export-components
export { MenuProvider, useMenu };
