import { createContext, useContext, useState } from "react";
import initial from "../data/data.json"

const ExtensionContext = createContext()

export function ExtensionProvider({ children }) {
    const [extension, setExtension] = useState(initial);
    const [filter, setFilter] = useState('all')

    const toggleExtension = (name) => {
        setExtension((prev) =>
            prev.map((item) =>
                item.name === name ? { ...item, isActive: !item.isActive } : item
            )
        )
    }

    const removeExtension = (name) => {
        setExtension((prev) => prev.filter((item) => item.name !== name))
    }

    const filteredExtensions = extension.filter((item) => {
        if (filter === 'active') return item.isActive
        if (filter === 'inactive') return !item.isActive
        return true
    })

    return (
        <ExtensionContext.Provider value={{ filteredExtensions, filter, setFilter, toggleExtension,removeExtension }}>
            {children}
        </ExtensionContext.Provider>
    );
}

export function useExtensions() {
    return useContext(ExtensionContext)
}