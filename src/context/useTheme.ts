import { createContext, useContext } from "react"
import type { Theme } from '../types'

export interface ThemeContextType {
    theme: Theme
    toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextType | null>(null)

export function useTheme(): ThemeContextType {
    const context = useContext(ThemeContext)

    if (!context) {
        throw new Error('useTheme must be used within an ThemeProvider')
    }

    return context
}