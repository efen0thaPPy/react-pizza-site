import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./pages/Layout";

import { UserProvider } from "./context/UserProvider";
import Home from "./pages/Home";

import Menu from "./pages/Menu";
import { MenuProvider } from "./context/MenuProvider";
import { CartProvider } from "./context/CartProvider";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import OrderDetails from "./components/Orders";
import { OrderProvider } from "./context/OrderProvider";
import OrderDetailsItem from "./components/OrderDetailsItem";
import Orders from "./components/Orders";

function App() {
  return (
    <div>
      <BrowserRouter>
        <UserProvider>
          <MenuProvider>
            <CartProvider>
              <OrderProvider>
                <Routes>
                  <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/order" element={<Order />} />
                    <Route
                      path="/order/:orderId"
                      element={<OrderDetailsItem />}
                    />
                    <Route path="/orders" element={<Orders />} />
                  </Route>
                </Routes>
              </OrderProvider>
            </CartProvider>
          </MenuProvider>
        </UserProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
