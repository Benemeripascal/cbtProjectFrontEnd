import { createContext, useContext, useReducer } from "react";
import { subject_initial, subject_Reducer } from "./ContextReducer";
const create_sub_context = createContext();

 function Subject_context({children}){
    const [state, dispatch] = useReducer(subject_Reducer, subject_initial);
    return (
        <create_sub_context.Provider value={{state, dispatch}}>
            {children}
        </create_sub_context.Provider>
    )
}
export default Subject_context
export function subjectContext_provider(){
    return useContext(create_sub_context);
}
