import { useState, type ReactNode } from "react";
import initial from "../data/data.json"
import { ExtensionContext } from "./useExtension";
import type { Extension, FilterType } from "../types";

interface ExtensionProviderProps {
    children: ReactNode
}

export function ExtensionProvider({ children }: ExtensionProviderProps) {
    const [extension, setExtension] = useState<Extension[]>(() => initial.map((item, index) => ({...item, id: index + 1, logo: item.logo.replace('./', '/')})));
    const [filter, setFilter] = useState<FilterType>('all')

    const toggleExtension = (name: string) => {
        setExtension((prev) =>
            prev.map((item) =>
                item.name === name ? { ...item, isActive: !item.isActive } : item
            )
        )
    }

    const removeExtension = (name: string) => {
        setExtension((prev) => prev.filter((item) => item.name !== name))
    }

    const filteredExtensions = extension.filter((item) => {
        if (filter === 'active') return item.isActive
        if (filter === 'inactive') return !item.isActive
        return true
    })

    const getExtensionById = (id: number) => extension.find((item) => item.id === id)

    return (
        <ExtensionContext.Provider value={{ filteredExtensions, filter, setFilter, toggleExtension, removeExtension, getExtensionById }}>
            {children}
        </ExtensionContext.Provider>
    );
}