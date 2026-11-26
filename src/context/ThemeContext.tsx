import { useState, useEffect,type ReactNode } from "react"
import type { Theme } from '../types'
import { ThemeContext } from './useTheme'

interface ThemeProviderProps {
    children: ReactNode
}

export function ThemeProvider({children}: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>('dark')
    const toggleTheme = () => {setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}

    useEffect(() =>{
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}