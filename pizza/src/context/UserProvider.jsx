import { createContext, useContext, useState } from "react";

const UserContext = createContext();

function UserProvider({ children }) {
  const [userName, setUsername] = useState("");

  return (
    <UserContext.Provider
      value={{ userName, setUsername, hasEntered: userName != "" }}
    >
      {children}
    </UserContext.Provider>
  );
}
function useUser() {
  const useUserContext = useContext(UserContext);
  return useUserContext;
}
// eslint-disable-next-line react-refresh/only-export-components
export { UserProvider, useUser };
