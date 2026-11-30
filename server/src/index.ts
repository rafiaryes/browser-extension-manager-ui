import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { pool } from "./db"

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/api/health', async (_req, res) => {
    const result = await pool.query('SELECT NOW()')
    res.json({ status: 'ok', dbTime: result.rows[0].now })
})

app.get('/api/extensions', async (_req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, name, logo, description, is_active AS "isActive" FROM extensions ORDER BY id ASC'
        )
        res.json(result.rows)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to fetch extensions' })
    }
})

app.patch('/api/extensions/:id', async (req, res) => {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
        res.status(400).json({ error: 'Invalid extension ID' })
        return
    }

    try {
        const result = await pool.query(
            'UPDATE extensions SET is_active = NOT is_active WHERE id = $1 RETURNING id, name, logo, description, is_active AS "isActive"',
            [id]
        )

        if (result.rowCount === 0) {
            res.status(404).json({ error: 'Extension not found' })
            return
        }

        res.json(result.rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to update extension' })
    }
})

app.delete('/api/extensions/:id', async (req, res) => {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) {
        res.status(400).json({ error: 'Invalid extension ID' })
        return
    }

    try {
        const result = await pool.query(
            'DELETE FROM extensions WHERE id = $1 RETURNING id',
            [id]
        )

        if (result.rowCount === 0) {
            res.status(404).json({ error: 'Extension not found' })
            return
        }

        res.status(204).send()
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to delete extension' })
    }
})

app.get('/api/extensions/:id/comments', async (req, res) => {
    const extensionsId = Number(req.params.id)
    if (Number.isNaN(extensionsId)) {
        res.status(400).json({ error: 'Invalid extension ID' })
        return
    }

    try {
        const result = await pool.query(
            'SELECT id, extension_id AS "postId", name, email, body FROM comments WHERE extension_id = $1 ORDER BY created_at DESC, id DESC',
            [extensionsId]
        )
        res.json(result.rows)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to fetch comments' })
    }
})

app.post('/api/extensions/:id/comments', async (req, res) => {
    const postId = Number(req.params.id)
    if (Number.isNaN(postId)) {
        res.status(400).json({ error: 'Invalid extension ID' })
        return
    }

    const { name, email, body } = req.body ?? {}
    if (
        typeof name !== 'string' || !name.trim() ||
        typeof email !== 'string' || !email.trim() ||
        typeof body !== 'string' || !body.trim()
    ) {
        res.status(400).json({ error: 'Name, email, and body are required' })
        return
    }

    try {
        const result = await pool.query(
            'INSERT INTO comments (extension_id, name, email, body) VALUES ($1, $2, $3, $4) RETURNING id, extension_id AS "postId", name, email, body',
            [postId, name.trim(), email.trim(), body.trim()]
        )
        res.status(201).json(result.rows[0])
    } catch (err) {
        if ((err as { code?: string })?.code === '23503') {
            res.status(404).json({ error: 'Extension not found' })
            return
        }
        console.error(err)
        res.status(500).json({ error: 'Failed to create comment' })
    }
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})