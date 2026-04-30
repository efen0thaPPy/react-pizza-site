import { Outlet } from "react-router-dom";
import Nav from "../components/Nav";

import { useUser } from "../context/UserProvider";
import { useMenu } from "../context/MenuProvider";
import CartFooter from "../components/CartFooter";
import { useCart } from "../context/CartProvider";
import SearchBar from "../components/SearchBar";

function Layout() {
  const { userName } = useUser();
  const { error, loading } = useMenu();
  const { getTotalPrice } = useCart();

  return (
    <>
      {!loading && !error && (
        <div
          className="flex min-h-screen flex-col bg-stone-100 font-pizza
            tracking-wider"
        >
          <header
            className="relative flex items-center justify-between bg-yellow-400
              px-2 py-2 sm:px-2 sm:py-2 sm:text-xl md:gap-x-4 md:px-4 md:py-4
              md:text-2xl xl:text-3xl"
          >
            <Nav />

            <SearchBar />

            <h3>{userName}</h3>
          </header>
          <main className="mb-44 flex-grow px-2 sm:p-5 lg:p-10 xl:p-20">
            <Outlet />
          </main>
          {getTotalPrice() !== 0 && (
            <footer
              className="fixed bottom-0 flex h-[50px] w-full flex-row
                justify-between bg-black px-2 py-2 text-lg md:h-[75px]
                md:text-xl"
            >
              <CartFooter />
            </footer>
          )}
        </div>
      )}
    </>
  );
}

export default Layout;
