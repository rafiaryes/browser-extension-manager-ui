import axios from "axios"
import type { Comment, NewComment } from "../types"

const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' })

export async function getExtensionComments(postId: number): Promise<Comment[]>   {
    const response = await api.get<Comment[]>(`/posts/${postId}/comments`)
    return response.data
}

export async function createExtensionComment(postId: number, payload: NewComment): Promise<Comment> {
    const response = await api.post<Comment>(`/post/${postId}/comments`, payload)
    return response.data
}