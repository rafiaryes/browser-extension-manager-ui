import { useExtension } from "../context/useExtension"
import { ExtensionCard } from "./ExtensionCard"

export function ExtensionGrid() {
    const { filteredExtensions, loading, error } = useExtension()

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

    if (filteredExtensions.length === 0) {
        return (
            <p className="text-center text-neutral-600 dark:text-neutral-300 py-12">No extensions found.</p>
        )
    }

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
            {filteredExtensions.map((item) => (<ExtensionCard key={item.id} extension={item} />))}
        </section>
    )
}