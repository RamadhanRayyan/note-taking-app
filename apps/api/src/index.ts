import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { log } from '@raymn/logger'
import "dotenv/config";
import { PrismaClient } from '@prisma/client'

const app = new Hono()
const prisma = new PrismaClient()

app.use('*', cors())

app.get('/', (c) => {
  log('Seseorang baru saja mampir ke API Catatan kita!')
  return c.text('API udah jalan, mantap!')
})

app.get('/notes', async (c) => {
  try {
    const notes = await prisma.note.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return c.json(notes)
  } catch (e) {
    console.error('Gagal ambil catatan:', e)
    return c.json({ error: 'Gagal ambil data' }, 500)
  }
})

app.post('/notes', async (c) => {
  try {
    const body = await c.req.json()
    const newNote = await prisma.note.create({
      data: {
        title: body.title,
        content: body.content,
      }
    })
    return c.json(newNote, 201)
  } catch (e) {
    console.error('Gagal nambah catatan:', e)
    return c.json({ error: 'Gagal simpan' }, 500)
  }
})

app.delete('/notes/:id', async (c) => {
  const id = c.req.param('id')
  try {
    await prisma.note.delete({
      where: { id }
    })
    return c.json({ success: true })
  } catch (e) {
    return c.json({ success: false, error: 'Gagal hapus, mungkin udah gaada' }, 404)
  }
})

const port = process.env.PORT ? parseInt(process.env.PORT) : 8000

serve({
  fetch: app.fetch,
  port: port
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
