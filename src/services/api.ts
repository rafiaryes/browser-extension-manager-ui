import axios from "axios"
import type { Comment, NewComment, Extension } from "../types"

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api' })

export async function getExtensionComments(postId: number): Promise<Comment[]>   {
    const response = await api.get<Comment[]>(`/extensions/${postId}/comments`)
    return response.data
}

export async function createExtensionComment(postId: number, payload: NewComment): Promise<Comment> {
    const response = await api.post<Comment>(`/extensions/${postId}/comments`, payload)
    return response.data
}

export async function getExtensions(): Promise<Extension[]> {
    const response = await api.get<Extension[]>('/extensions')
    return response.data
}

export async function toggleExtensionApi(id: number): Promise<Extension> {
    const response = await api.patch<Extension>(`/extensions/${id}`)
    return response.data
}

export async function deleteExtensionApi(id:number): Promise<void> {
    await api.delete(`/extensions/${id}`)
}