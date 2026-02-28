import { getOverview } from '../lib/railsClient.js'

function getBearerToken(req) {
  const header = req.headers.authorization || ''
  return header.startsWith('Bearer ') ? header.slice(7) : ''
}

function withTimeout(promise, ms, label = 'timeout') {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`${label} after ${ms}ms`)), ms)
    )
  ])
}

export default async function adminRoutes(app) {
  app.log.info('adminRoutes loaded ✅')

  app.get('/ping', async (req, reply) => {
    return reply.send({ ok: true })
  })

  app.get('/overview', async (req, reply) => {
    app.log.info('overview: start')

    const token = getBearerToken(req)
    if (!token || token !== process.env.ADMIN_TOKEN) {
      app.log.warn('overview: unauthorized')
      return reply.code(401).send({ error: 'Unauthorized' })
    }

    try {
      app.log.info('overview: before getOverview')
      const data = await withTimeout(getOverview(), 6000, 'gateway getOverview')
      app.log.info('overview: after getOverview')
      return reply.send(data)
    } catch (e) {
      const msg = String(e?.message || e)
      app.log.error({ err: msg }, 'overview: error')
      const code = msg.includes('timeout') ? 504 : 500
      return reply.code(code).send({ error: msg })
    } finally {
      app.log.info('overview: end')
    }
  })
}
