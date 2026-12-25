import { serve } from 'srvx'
import { staticMiddleware } from 'srvx/static'
import app from './dist/server/server.js'

const files = staticMiddleware({ dir: 'dist/client', encodings: true })

serve({
  port: Number(process.env.PORT ?? 3000),
  hostname: '0.0.0.0',
  gracefulShutdown: true,
  fetch(request) {
    return files(request, () => app.fetch(request))
  },
})
