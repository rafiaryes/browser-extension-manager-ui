import axios from "axios"
import type { Comment } from "../types"

const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' })

export async function getExtensionComments(postId: number): Promise<Comment[]>   {
    const response = await api.get<Comment[]>(`/posts/${postId}/comments`)
    return response.data
}