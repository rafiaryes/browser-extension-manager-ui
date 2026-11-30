import { useState, type ReactNode } from "react"
import { ExtensionContext } from "./useExtension"
import type { Extension, FilterType } from "../types"
import { useEffect } from "react"
import { getExtensions, toggleExtensionApi, deleteExtensionApi } from "../services/api"

interface ExtensionProviderProps {
    children: ReactNode
}

export function ExtensionProvider({ children }: ExtensionProviderProps) {
    const [extension, setExtension] = useState<Extension[]>([]);
    const [filter, setFilter] = useState<FilterType>('all')
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let isCancelled = false

        async function fetchExtensions() {
            try {
                const data = await getExtensions()
                if (!isCancelled) {
                    setExtension(data)
                }
            } catch {
                if (!isCancelled) {
                    setError('Failed to load extension')
                }
            } finally {
                if (!isCancelled) {
                    setLoading(false)
                }
            }
        }

        fetchExtensions()
        
        return () => {
            isCancelled = true
        }
    }, [])

    const toggleExtension = async (id: number) => {
        try {
            const updated = await toggleExtensionApi(id)
            setExtension((prev) => prev.map((item) => (item.id === id ? updated : item)))
        } catch (err) {
            console.error('Failed to toggle extension:', err)
        }
    }

    const removeExtension = async (id: number) => {
        try {
            await deleteExtensionApi(id)
            setExtension((prev) => prev.filter((item) => item.id !== id))
        } catch (err) {
            console.error('Failed to remove extension:', err)
        }
    }

    const filteredExtensions = extension.filter((item) => {
        if (filter === 'active') return item.isActive
        if (filter === 'inactive') return !item.isActive
        return true
    })

    const getExtensionById = (id: number) => extension.find((item) => item.id === id)

    return (
        <ExtensionContext.Provider value={{ filteredExtensions, filter, setFilter, toggleExtension, removeExtension, getExtensionById, loading, error }}>
            {children}
        </ExtensionContext.Provider>
    );
}