import { useCart } from "../context/CartProvider";
import Button from "./Button";

function Pizza({ pizza }) {
  const { addToCart, isInTheCart, howManyInTheCart } = useCart();

  return (
    <div
      className="flex flex-col items-center text-center text-xl md:text-2xl
        xl:flex-none"
    >
      <img
        className="h-auto w-36 max-w-full rounded-sm object-cover sm:w-40
          md:w-48 lg:w-64"
        src={`${pizza.imageUrl}`}
        width={300}
        height={300}
        alt={`${pizza.name}`}
      />
      <div className="flex flex-col gap-y-2 md:gap-6">
        <h2 className="text-xl font-medium md:text-3xl">{pizza.name}</h2>
        <div className="italic text-slate-500">
          {pizza.ingredients.map((el) => (
            <span>{el}, </span>
          ))}
        </div>
        {isInTheCart(pizza) ? (
          <>
            <div className="flex items-center justify-center gap-x-4">
              <Button type="small" onClick={() => addToCart(pizza, -1)}>
                -
              </Button>
              <h2>{howManyInTheCart(pizza)}</h2>
              <Button type="small" onClick={() => addToCart(pizza, +1)}>
                +
              </Button>
            </div>
          </>
        ) : (
          <Button type="big" onClick={() => addToCart(pizza, +1)}>
            Add to cart
          </Button>
        )}
        <h3 className="font-bold italic md:text-3xl">
          {pizza.unitPrice} dollars
        </h3>
      </div>
    </div>
  );
}

export default Pizza;
