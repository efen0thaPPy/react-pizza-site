function Header({ children, type = "primary" }) {
  const style = {
    small:
      "p-3 text-center font-semibold text-stone-700 " +
      "sm:text-baseline md:text-lg lg:text-xl xl:text-2xl ",

    primary:
      "p-3 text-center font-semibold text-stone-700 " +
      "sm:text-xl md:text-2xl lg:text-4xl xl:text-5xl lg:",
  };
  return (
    <div>
      <h2 className={style[type]}>{children}</h2>
    </div>
  );
}

export default Header;
