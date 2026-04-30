import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [searchQuery, setSearchQuery] = useState();
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/order/${searchQuery}`);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        className="hidden rounded-full px-2 py-1 sm:inline lg:absolute
          lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Your order ID"
      />
    </form>
  );
}

export default SearchBar;
