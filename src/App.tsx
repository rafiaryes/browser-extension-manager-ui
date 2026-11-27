import { Header } from "./components/Header"
import { Routes, Route } from "react-router"
import { HomePage } from "./pages/HomePage"
import { ExtensionDetailPage } from "./pages/ExtensionDetailPage"
import { NotFoundPage } from "./pages/NotFoundPage"

function App() {

  return (
    <div className="font-sans min-h-screen bg-light-gradient text-neutral-900 dark:bg-dark-gradient dark:text-neutral-0">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/extensions/:id" element={<ExtensionDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )

}

export default App
