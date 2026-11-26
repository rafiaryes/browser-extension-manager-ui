import { createContext, useContext } from "react";
import type { Extension, FilterType } from "../types";

export interface ExtensionContextType {
    filteredExtensions: Extension[]
    filter: FilterType
    setFilter: (filter: FilterType) => void
    toggleExtension: (name: string) => void
    removeExtension: (name: string) => void
    selectedExtension: Extension | null
    selectExtension: (id: number | null) => void
}

export const ExtensionContext = createContext<ExtensionContextType | null>(null)

export function useExtension() {
    const context = useContext(ExtensionContext)

    if (!context) {
        throw new Error('useExtension must be used within a ExtensionProvider')
    }

    return context
}