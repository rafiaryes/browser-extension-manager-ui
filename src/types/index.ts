export interface Extension {
    logo: string
    name: string
    description: string
    isActive: boolean
    id: number
}

export interface Comment {
    postId: number
    id: number
    name: string
    email: string
    body: string
}

export type FilterType = 'all' | 'active' | 'inactive'

export type Theme = 'light' | 'dark'

export type NewComment = Omit<Comment, 'id' | 'postId'>