import { markRaw, type App } from 'vue'
import { appleKey, createApple, type AppleOptions, type AppleContext } from './core/context'
import { foundationComponents } from './components/foundation'
import { formComponents } from './components/forms'
import { contentComponents } from './components/content'
import { overlayComponents } from './components/overlays'
import { motionComponents } from './components/motion'
import { navigationComponents } from './components/navibar'
import { speedDialComponents } from './components/speed-dial'
import { AppleEntrance, AppleRipple, AppleSelection } from './core/motion'
import './styles/base.css'
import './styles/forms.css'
import './styles/date-picker.css'
import './styles/content.css'
import './styles/navibar.css'
import './styles/overlays.css'
import './styles/scrollbar.css'
import './styles/sizes.css'

export * from './core/context'
export { appleSizes, normalizeSize } from './core/size'
export type { AppleSize, AppleSizeName } from './core/size'
export { isTouchDevice, isVerticalScreen } from './core/device'
export * from './components/foundation'
export * from './components/forms'
export * from './components/content'
export * from './components/speed-dial'
// The image viewer is an implementation detail of AppleImage. Keep the public
// overlay surface explicit so internal components cannot become package APIs.
export { AppleDialog, AppleDrawer, AppleSheet, AppleSnackbar, AppleOverlayHost, ApplePopover, AppleTooltip, AppleMenu, AppleActionSheet } from './components/overlays'
export type { AppleMenuItem, AppleViewerImage } from './components/overlays'
export * from './components/motion'
export * from './components/navibar'
export * from './core/motion'

export { overlayComponents }
export const components = { ...foundationComponents, ...formComponents, ...contentComponents, ...overlayComponents, ...motionComponents, ...navigationComponents, ...speedDialComponents }

export function createAppleUI(options: AppleOptions = {}): AppleContext & { install(app: App): void } {
  const context = createApple(options)
  return markRaw({
    ...context,
    install(app: App) {
      app.provide(appleKey, context)
      app.config.globalProperties.$apple = context
      app.directive('apple-ripple', AppleRipple)
      app.directive('apple-selection', AppleSelection)
      app.directive('apple-entrance', AppleEntrance)
      for (const [name, component] of Object.entries(components)) app.component(name, component)
      app.onUnmount(() => context.dispose())
    },
  })
}

type AppleGlobalComponents = typeof components

declare module 'vue' {
  interface ComponentCustomProperties { $apple: ReturnType<typeof createApple> }
  interface GlobalComponents extends AppleGlobalComponents {}
}
