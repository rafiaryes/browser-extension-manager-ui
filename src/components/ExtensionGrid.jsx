import { useExtension } from "../context/ExtensionContext";
import { ExtensionCard } from "./ExtensionCard";

export function ExtensionGrid() {
    const { filteredExtensions } = useExtension()

    if (filteredExtensions.length === 0) {
        return (
            <p className="text-center text-neutral-600 dark:text-neutral-300 py-12">No extensions found.</p>
        )
    }

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
            {filteredExtensions.map((item) => (<ExtensionCard key={item.name} extension={item} />))}
        </section>
    )
}