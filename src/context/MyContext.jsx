import { createContext } from "react";

export let MyStore = createContext()

export const MyContextProvider = ({children}) => {

    let greet = "good night"

    return <MyStore.Provider value={greet}>
        {children}
    </MyStore.Provider>
}