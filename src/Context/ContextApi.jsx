import React, { createContext, useContext, useReducer} from 'react'
import { FuncReducer, initialState } from './ContextReducer'
const quizContext = createContext()
function ContextApi({children}) {
  const [state, dispatch] = useReducer(FuncReducer, initialState)
  return (
    <quizContext.Provider value={{ state, dispatch }}>
      {children}
    </quizContext.Provider>
  );
}

export default ContextApi
export function ContextProvider(){
  return useContext(quizContext)
}
