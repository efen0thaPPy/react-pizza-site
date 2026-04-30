import { useMenu } from "../context/MenuProvider";
import Pizza from "./Pizza";

function PizzaList() {
  const { pizzas } = useMenu();
  return (
    <div
      className="flex flex-col place-items-center items-center justify-center
        gap-4 gap-y-8 px-4 py-6 sm:grid sm:grid-cols-2 sm:gap-y-20
        xl:grid-cols-3"
    >
      {pizzas.map((el) => (
        <Pizza pizza={el} key={el.id}></Pizza>
      ))}
    </div>
  );
}

export default PizzaList;
