function Button({ children, onClick, type = "small" }) {
  const base =
    " inline-block rounded-full font-medium border-stone-800  " +
    "focus:outline-none focus:ring-2 focus:ring-stone-800  " +
    "whitespace-nowrap ";
  const style = {
    base: base,
    big:
      base +
      " px-6 py-2 bg-yellow-300 focus:bg-yellow-200 hover:bg-yellow-200 " +
      " md:px-8 md:py-4 md:text-xl lg:text-2xl xl:px-12 xl:py-6 ",

    small:
      base +
      " px-4 md:px-5 lg:px-6 md:py-2 md:text-lg lg:text-xl xl:text-2xl bg-yellow-300 focus:bg-yellow-200 hover:bg-yellow-200 ",

    secondary:
      base +
      " px-6 py-2 bg-orange-400 hover:bg-orange-300 focus:bg-orange-300 md:px-8 md:py-4 md:text-xl lg:text-2xl xl:px-12 xl:py-6 ",

    shipping:
      base +
      " px-6 py-2 bg-green-500  focus:ring-0 md:px-8 md:py-4 md:text-xl lg:text-2xl xl:px-12 xl:py-6 cursor-default ",

    premiumActive:
      base +
      " px-6 py-2 bg-rose-700 text-slate-100 focus:ring-0 md:px-8 md:py-4 md:text-xl lg:text-2xl xl:px-12 xl:py-6 cursor-default ",

    premiumInactive:
      base +
      " px-6 py-2 bg-rose-500 text-slate-100 hover:bg-rose-700 focus:ring-0 md:px-8 md:py-4 md:text-xl lg:text-2xl xl:px-12 xl:py-6 cursor-default ",

    arrived:
      base +
      " px-6 py-2 bg-sky-500  focus:ring-0 md:px-8 md:py-4 md:text-xl lg:text-2xl xl:px-12 xl:py-6 cursor-default ",
  };

  return (
    <div>
      <button className={`${style[type]}`} onClick={onClick}>
        {children}
      </button>
    </div>
  );
}

export default Button;
