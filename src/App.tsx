import { Header } from "./components/Header"
import { FilterBar } from "./components/FilterBar"
import { ExtensionGrid } from "./components/ExtensionGrid"

function App() {

  return (
    <div className="font-sans min-h-screen bg-light-gradient text-neutral-900 dark:bg-dark-gradient dark:text-neutral-0">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Header />
        <main>
          <FilterBar />
          <ExtensionGrid />
        </main>
      </div>
    </div>
  )
}

export default App
