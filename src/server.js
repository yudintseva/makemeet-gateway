import 'dotenv/config'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import adminRoutes from './routes/admin.js'

const app = Fastify({ logger: true })

await app.register(cors, {
  origin: true,
  methods: ['GET'],
  allowedHeaders: ['Authorization', 'Content-Type']
})

app.get('/health', async () => ({ ok: true }))

await app.register(adminRoutes, { prefix: '/admin' })

// 👇 ДОБАВЬ ЭТО
await app.ready()
console.log('=== ROUTES ===')
app.printRoutes()
console.log('=== ROUTES END ===')

const port = Number(process.env.PORT || 3000)
await app.listen({ port, host: '0.0.0.0' })
