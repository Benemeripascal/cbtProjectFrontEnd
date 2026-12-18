


import { useContext, createContext, useReducer, useEffect } from "react";
import { Auth_Reducer, initial_Login } from "./ContextReducer";
import { RefreshToken } from "../api/FetchApi";
const LoginContext = createContext();
export function Context_login({ children }) {
  const [state, dispatch] = useReducer(Auth_Reducer, initial_Login);

  useEffect(() => {
    let active = true;

    async function authenticate() {
      try {
        const token_response = await RefreshToken();
         
        if (active) {
          dispatch({
            type: "REFRESH_TOKEN",
            payload: token_response.message,
          });
        }
      } catch (error) {
        console.log(error)
        if (active) {
          dispatch({
            type: "LOGOUT",
          });
        }
      }
    }

    authenticate();

    return () => {
      active = false;
    };
  }, []);

  return (
    <LoginContext.Provider value={{ state, dispatch }}>
      {children}
    </LoginContext.Provider>
  );
}

export function Auth_login() {
  return useContext(LoginContext);
}
