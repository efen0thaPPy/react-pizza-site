import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <>
      <nav
        className="flex justify-around gap-x-4 italic tracking-widest sm:gap-x-6
          md:gap-x-8 lg:gap-x-10"
      >
        <NavLink
          className="px-2 py-1 text-stone-800 hover:font-medium
            hover:drop-shadow-lg"
          to={"/"}
        >
          Home
        </NavLink>
        <NavLink
          className="px-2 py-1 text-stone-800 hover:font-medium
            hover:drop-shadow-lg"
          to={"/menu"}
        >
          Menu
        </NavLink>
        <NavLink
          className="px-2 py-1 text-stone-800 hover:font-medium
            hover:drop-shadow-lg"
          to={"/orders"}
        >
          Orders
        </NavLink>
      </nav>
    </>
  );
}

export default Nav;
