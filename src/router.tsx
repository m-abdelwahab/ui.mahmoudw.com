import { createRouter as createTanStackRouter, Link } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { buttonVariants } from '#/components/ui/button'

function NotFound() {
  return (
    <main className="page-wrap px-4 pb-16 pt-20 text-center">
      <p className="m-0 mb-2 text-sm font-medium text-fg-3">404</p>
      <h1 className="m-0 mb-3 text-3xl font-semibold tracking-display text-fg-1">
        Page not found
      </h1>
      <p className="m-0 mb-6 text-sm text-fg-3">
        The page you are looking for does not exist or has moved.
      </p>
      <Link to="/" className={buttonVariants({ variant: 'outline' })}>
        Back to overview
      </Link>
    </main>
  )
}

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultNotFoundComponent: NotFound,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
