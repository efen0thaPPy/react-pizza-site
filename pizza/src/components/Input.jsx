function Input({ children, state, setState }) {
  return (
    <input
      value={state}
      onChange={(e) => setState(e.target.value)}
      className="hover: w-full rounded-full border-2 border-stone-300 px-4 py-2
        outline-none transition-all duration-300 hover:ring-2
        hover:ring-yellow-400 focus:ring-2 focus:ring-yellow-400 md:py-4"
    >
      {children}
    </input>
  );
}

export default Input;
