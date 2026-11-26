import { useState } from "react";
import { ConfirmModal } from "./ConfirmModal";
import { useExtension } from "../context/useExtension";
import type { Extension } from "../types";

interface ExtensionCardProps {
    extension: Extension
}

export function ExtensionCard({ extension }: ExtensionCardProps) {
    const { toggleExtension, removeExtension, selectExtension } = useExtension()

    const [pendingAction, setPendingAction] = useState<'remove' | 'deactivate' | null>(null)

    const handleToggleClick = () => {
        if (extension.isActive) {
            setPendingAction('deactivate')
        } else {
            toggleExtension(extension.name)
        }
    }

    const handleConfirm = () => {
        if (pendingAction === 'remove') {
            removeExtension(extension.name)
        } else if (pendingAction === 'deactivate') {
            toggleExtension(extension.name)
        }
        setPendingAction(null)
    }

    return (
        <>
            <article className="flex flex-col justify-between gap-10 p-5 rounded-2xl bg-neutral-0 border border-neutral-200 shadow-xs dark:bg-neutral-800 dark:border-neutral-700">
                <button type="button" onClick={() => selectExtension(extension.id)} className="flex items-start gap-4 text-left cursor-pointer group rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
                    <img src={extension.logo} alt={`${extension.name} logo`} className="w-14 h-14 shrink-0" />
                    <div>
                        <h2 className="text-xl font-bold mb-1.5 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">{extension.name}</h2>
                        <p className="text-base text-neutral-600 dark:text-neutral-300 leading-snug">{extension.description}</p>
                    </div>
                </button>
                <div className="flex items-center justify-between">
                    <button type="button"
                        onClick={() => setPendingAction('remove')}
                        className="px-4 py-2 rounded-full text-sm font-medium border border-neutral-300 cursor-pointer transition-colors hover:bg-red-700 hover:text-neutral-0 hover:border-red-700 dark:border-neutral-600 dark:hover:bg-red-400 dark:hover:text-neutral-900 dark:hover:border-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
                        Remove
                    </button>
                    <button
                        type="button"
                        role="switch"
                        aria-checked={extension.isActive}
                        aria-label={`Toggle ${extension.name}`}
                        onClick={handleToggleClick}
                        className={`relative inline-flex items-center w-9 h-5 rounded-full p-0.5 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 ${extension.isActive ? 'bg-red-700 hover:bg-red-500 dark:bg-red-400 dark:hover:bg-red-500' : 'bg-neutral-300 dark:bg-neutral-600'
                            }`}
                    >
                        <span
                            className={`block w-4 h-4 rounded-full bg-neutral-0 shadow-xs transition-transform ${extension.isActive ? 'translate-x-4' : 'translate-x-0'
                                }`}
                        />
                    </button>
                </div>
            </article>
            <ConfirmModal
                open={pendingAction !== null}
                title={pendingAction === 'remove' ? 'Remove Extension' : 'Deactivate Extension'}
                message={
                    pendingAction === 'remove'
                        ? `Are you sure you want to remove "${extension.name}"?`
                        : `Are you sure you want to deactivate "${extension.name}"?`
                }
                confirmLabel={pendingAction === 'remove' ? 'Remove' : 'Deactivate'}
                onConfirm={handleConfirm}
                onCancel={() => setPendingAction(null)}
            />
        </>
    )
}