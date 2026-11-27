import { useState, type FormEvent } from "react";
import type { NewComment } from "../types";

interface CommentProps {
    onAddComment: (payload: NewComment) => Promise<void>
}

export function CommentForm({ onAddComment }: CommentProps) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [body, setBody] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!name.trim() || !email.trim() || !body.trim()) {
            setError('All fields are required.')
            return
        }

        try {
            setSubmitting(true)
            setError(null)
            await onAddComment({ name: name.trim(), email: email.trim(), body: body.trim() })
            setName('')
            setEmail('')
            setBody('')
        } catch {
            setError('Failed to post comment. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="p-5 rounded-2xl bg-neutral-0 border border-neutral-200 shadow-xs dark:bg-neutral-800 dark:border-neutral-700 mb-6 flex flex-col gap-4">
            <div>
                <label htmlFor="comment-name" className="block text-sm font-medium">Name</label>
                <input id="comment-name" type="text" className="w-full mt-1 px-3 py-2 rounded-xl border border-neutral-300 bg-neutral-0 text-neutral-900 dark:bg-neutral-700 dark:border-neutral-600 dark:text-neutral-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-500 disabled:opacity-60"  value={name} onChange={(e) => setName(e.target.value)} disabled={submitting}/>
            </div>
            <div>
                <label htmlFor="comment-email" className="block text-sm font-medium">Email</label>
                <input id="comment-email" type="email" className="w-full mt-1 px-3 py-2 rounded-xl border border-neutral-300 bg-neutral-0 text-neutral-900 dark:bg-neutral-700 dark:border-neutral-600 dark:text-neutral-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-500 disabled:opacity-60"  value={email} onChange={(e) => setEmail(e.target.value)} disabled={submitting}/>
            </div>
            <div>
                <label htmlFor="comment-body" className="block text-sm font-medium">Comment</label>
                <textarea id="comment-body" rows={3} className="w-full mt-1 px-3 py-2 rounded-xl border border-neutral-300 bg-neutral-0 text-neutral-900 dark:bg-neutral-700 dark:border-neutral-600 dark:text-neutral-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-500 disabled:opacity-60" value={body} onChange={(e) => setBody(e.target.value)} disabled={submitting}/>
            </div>
            {error && <p className="text-sm text-red-700 dark:text-red-400">{error}</p>}
            <button type="submit" disabled={submitting} className="self-end px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors bg-red-700 text-neutral-0 hover:bg-red-500 dark:bg-red-400 dark:text-neutral-900 dark:hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
                {submitting ? 'Posting...' : 'Post Comment'}
            </button>
        </form>
    )
}