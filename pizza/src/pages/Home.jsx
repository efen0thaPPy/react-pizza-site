import { useState } from "react";
import { useUser } from "../context/UserProvider";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Header from "../components/Header";

function Home() {
  const [tempName, setTempName] = useState("");
  const { setUsername, hasEntered } = useUser();
  const navigate = useNavigate();

  function onClick() {
    if (!hasEntered) {
      setUsername(tempName);
      if (tempName !== "") navigate("/menu");
    } else navigate("/menu");
  }
  return (
    <>
      <section
        className="flex flex-col items-center gap-4 py-6 text-xl sm:gap-6
          sm:text-3xl"
      >
        <Header>
          Welcome to the random pizza shop
          <span className="block py-2 font-bold tracking-wider text-yellow-500">
            {" "}
          </span>
        </Header>

        {!hasEntered && (
          <>
            <h2>Login through your name</h2>
            <input
              className="rounded-full px-4 py-1"
              placeholder="Your full name"
              type="text"
              value={tempName}
              onChange={(e) => {
                setTempName(e.target.value);
              }}
            />
          </>
        )}
        {
          <Button type="big" onClick={onClick}>
            Continue
          </Button>
        }
      </section>
    </>
  );
}

export default Home;
