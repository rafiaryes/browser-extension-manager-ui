import { Link } from "react-router"

export function NotFoundPage() {
    return (
        <section className="text-center py-20">
            <h1 className="text-4xl font-bold mb-3">404</h1>
            <p className="text-neutral-600 dark:text-neutral-300 mb-6">Page not found.</p>
            <Link to="/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-red-700 text-neutral-0 hover:bg-red-500 dark:bg-red-400 dark:text-neutral-900 dark:hover:bg-red-500 transition-colors">Back to Home</Link>
        </section>
    )
}