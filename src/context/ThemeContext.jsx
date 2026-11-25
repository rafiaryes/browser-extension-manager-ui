import { useState, useEffect } from "react";
import { ThemeContext } from './useTheme'

export function ThemeProvider({children}) {
    const [theme, setTheme] = useState('dark')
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