import { consoleRouter } from './console'
import { searchRouter } from './search'
import { rotateRouter } from './rotate'
import { measureRouter } from './mesure'
import { bridgeRouter } from './bridge'
import { cityRouter } from './cityView'

export const layoutRouter = {
  path: '/',
  redirect: '/rotate',
  component: () => import('@/views/layout/index.vue'),
  children: [
    consoleRouter,
    searchRouter,
    rotateRouter,
    measureRouter,
    bridgeRouter,
    cityRouter,
  ],
}
