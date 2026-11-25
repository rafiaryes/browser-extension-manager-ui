import { createContext, useContext } from "react";

export const ExtensionContext = createContext()

export function useExtension() {
    return useContext(ExtensionContext)
}