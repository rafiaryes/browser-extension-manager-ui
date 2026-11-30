import { pool } from "./db"
import initialExtensions from "../../src/data/data.json"

async function seed() {
    for (const item of initialExtensions) {
        await pool.query(
            `INSERT INTO extensions (name, logo, description, is_active)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (name) DO NOTHING`,
            [item.name, item.logo.replace('./', '/'), item.description, item.isActive]
        )
    }

    console.log('Seed Complete')
    await pool.end()
}

seed().catch((err) => {
    console.error('Seed failed:', err)
    process.exit(1)
})