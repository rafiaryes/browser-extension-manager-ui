import { useEffect, useState } from "react"
import type { Comment, Extension, NewComment } from "../types"
import { getExtensionComments, createExtensionComment } from "../services/api"
import { CommentForm } from "./CommentForm"

interface ExtensionDetailProps { extension: Extension; onBack: () => void }

export function ExtensionDetail({ extension, onBack }: ExtensionDetailProps) {
    const [comments, setComments] = useState<Comment[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let isCancelled = false

        async function fetchComments() {
            try {
                const data = await getExtensionComments(extension.id)
                if (!isCancelled) {
                    setComments(data)
                }
            } catch {
                if (!isCancelled) {
                    setError('Failed to load comments')
                }
            } finally {
                if (!isCancelled) {
                    setLoading(false)
                }
            }
        }

        fetchComments()

        return () => {
            isCancelled = true
        }
    }, [extension.id])

    const handleAddComment = async (payload: NewComment) => {
        const created = await createExtensionComment(extension.id, payload)
        setComments((prev) => [created, ...prev])
    }

    return (
        <section className="mt-8 pb-12">
            <button type="button" onClick={onBack} className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-medium border border-neutral-300 bg-neutral-0 cursor-pointer transition-colors hover:bg-neutral-100 dark:bg-neutral-800 dark:border-neutral-600 dark:hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
                <i className="pi pi-arrow-left text-sm" aria-hidden="true" />
                Back to Extensions
            </button>
            <article className="p-6 rounded-2xl bg-neutral-0 border border-neutral-200 shadow-xs dark:bg-neutral-800 dark:border-neutral-700 mb-8">
                <div className="flex items-start gap-4">
                    <img src={extension.logo} alt={`${extension.name} logo`} className="w-16 h-16 shrink-0" />
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-2xl font-bold">{extension.name}</h1>
                            <span
                                className={`px-3 py-0.5 rounded-full text-xs font-medium ${extension.isActive
                                    ? 'bg-red-700 text-neutral-0 dark:bg-red-400 dark:text-neutral-900'
                                    : 'bg-neutral-200 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300'
                                    }`}
                            >
                                {extension.isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                        <p className="text-base text-neutral-600 dark:text-neutral-300">{extension.description}</p>
                    </div>
                </div>
            </article>
            <div>
                <h2 className="text-xl font-bold mb-4">Comments ({comments.length})</h2>
                <CommentForm onAddComment={handleAddComment} />

                {loading && (
                    <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-300 py-8">
                        <i className="pi pi-spin pi-spinner text-xl" aria-hidden="true" />
                        <span>Loading comments...</span>
                    </div>
                )}

                {!loading && error && (
                    <p className="text-red-700 dark:text-red-400 py-4">{error}</p>
                )}

                {!loading && !error && (
                    comments.length === 0 ? (
                        <p className="text-neutral-600 dark:text-neutral-300 py-4">
                            No comments yet. Be the first to comment!
                        </p>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {comments.map((comment) => (
                                <article key={comment.id} className="p-5 rounded-2xl bg-neutral-0 border border-neutral-200 shadow-xs dark:bg-neutral-800 dark:border-neutral-700">
                                    <h3 className="font-bold text-base mb-1">{comment.name}</h3>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-2">{comment.email}</p>
                                    <p className="text-base text-neutral-700 dark:text-neutral-200">{comment.body}</p>
                                </article>
                            ))}
                        </div>
                    )
                )}
            </div>
        </section>
    )
}