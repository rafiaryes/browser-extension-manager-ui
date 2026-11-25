import { useTheme } from "./context/ThemeContext"

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main className="min-h-screen bg-light-gradient text-neutral-900 font-bold dark:bg-dark-gradient dark:text-neutral-0">
      <h1>Extension List</h1>
      <button onClick={toggleTheme}>{theme}</button>
    </main>
  )
}

export default App
