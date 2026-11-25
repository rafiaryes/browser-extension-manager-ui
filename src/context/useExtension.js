import { createContext, useContext } from "react";

export const ExtensionContext = createContext(null)

export function useExtension() {
    const context = useContext(ExtensionContext)

    if (!context) {
        throw new Error('useExtension must be used within a ExtensionProvider')
    }

    return context
}