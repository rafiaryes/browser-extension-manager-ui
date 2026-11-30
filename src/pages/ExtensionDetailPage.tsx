import { Link, useNavigate, useParams } from "react-router"
import { useExtension } from "../context/useExtension"
import { ExtensionDetail } from "../components/ExtensionDetail"

export function ExtensionDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { getExtensionById, loading, error } = useExtension()

    const extension = getExtensionById(Number(id))

    if (loading) {
        return (
            <div className="flex items-center justify-center gap-3 text-neutral-600 dark:text-neutral-300 py-12">
                <i className="pi pi-spin pi-spinner text-xl" aria-hidden="true" />
                <span>Loading extension...</span>
            </div>
        )
    }

    if (error) {
        return (
            <p className="text-center text-red-700 dark:text-red-400 py-12">{error}</p>
        )
    }

    if (!extension) {
        return (
            <section className="text-center py-20">
                <h1 className="text-2xl font-bold mb-3">Extensions not found</h1>
                <Link to="/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-red-700 text-neutral-0 hover:bg-red-500 dark:bg-red-400 dark:text-neutral-900 dark:hover:bg-red-500 transition-colors">Back to Extensions</Link>
            </section>
        )
    }

    return (
        <ExtensionDetail key={extension.id} extension={extension} onBack={() => navigate("/")} />
    )
}