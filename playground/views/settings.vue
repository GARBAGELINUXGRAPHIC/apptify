<template>
  <main>
  <apple-container class="main-content directory-layout settings-page" :data-preview-motion="previewMotion" :data-preview-ripple="rippleAllowed && apple.ripple.value.enabled">
    <aside class="settings-sidebar">
      <h1><IconAdjustmentsHorizontal :size="22" aria-hidden="true" />设置</h1>
      <nav class="directory-tree" aria-label="设置导航"><apple-tree v-model="selectedSetting" v-model:expanded="expandedSettings" :items="settingsTree" label="设置目录" @select="navigateSetting" /></nav>
      <p>让界面跟随你的偏好。</p>
    </aside>
    <div class="settings-content">
    <header class="page-heading settings-heading">
      <div><div class="page-kicker">APPTIFY / 外观与交互</div><h2>外观设置</h2><p>调整主题、动效与材质，即刻查看效果。</p></div>
      <apple-button variant="secondary" size="small" @click="reset">恢复默认设置</apple-button>
    </header>
    <div class="settings-grid">
      <apple-card id="setting-theme" class="settings-section" tabindex="-1" aria-labelledby="theme-heading">
        <div class="settings-section-heading">
          <div>
            <h2 id="theme-heading"><IconPalette :size="18" aria-hidden="true" />主题</h2>
            <p>选择喜欢的色彩，应用于所有页面。</p>
          </div>
          <apple-button variant="borderless" size="small" icon-only :icon="IconRestore" label="恢复默认主题" @click="apple.theme.value.set('light')" />
        </div>
        <div class="theme-picker" role="group" aria-label="选择主题">
          <apple-link as="button" v-for="theme in themes" class="theme-choice" :key="theme.value" type="button" :aria-pressed="apple.theme.value.name === theme.value" :class="{ selected: apple.theme.value.name === theme.value }" @click="apple.theme.value.set(theme.value)">
            <span aria-hidden="true" class="theme-swatch" :style="{ background: theme.background, color: theme.accent }"><i /><i /><i /></span>
            <span class="theme-label">{{ theme.label }}<IconCheck v-if="apple.theme.value.name === theme.value" :size="15" aria-hidden="true" /></span>
          </apple-link>
        </div>
        <div class="theme-colors" role="group" aria-label="主题颜色">
          <div v-for="color in themeColors" :key="`${apple.theme.value.resolved}:${color.token}`" class="setting-control-row">
            <apple-color-picker :label="color.label" :model-value="apple.theme.value.current.tokens[color.token]" allow-transparency
              @update:model-value="value => apple.theme.value.setTokens({ [color.token]: value })" />
            <apple-button variant="borderless" size="small" icon-only :icon="IconRestore" :label="`恢复默认${color.label}`" @click="apple.theme.value.resetToken(color.token)" />
          </div>
        </div>
      </apple-card>
      <apple-card id="setting-motion" class="settings-section" tabindex="-1" aria-labelledby="motion-heading">
        <div class="settings-section-heading">
          <div>
            <h2 id="motion-heading"><IconRipple :size="18" aria-hidden="true" />动效</h2>
            <p>为页面切换和组件交互选择动效强度。</p>
          </div>
          <apple-button variant="borderless" size="small" icon-only :icon="IconRestore" label="恢复默认动效" @click="setMotion('auto')" />
        </div>
        <apple-segmented-control :model-value="apple.motion.value.mode" :items="motionOptions" label="全局动效" @update:model-value="setMotion" />
        <p class="settings-note">{{ motionDescriptions[apple.motion.value.mode] }}<template v-if="apple.motion.value.reduced"> 系统已开启减少动态效果。</template></p>
        <div ref="motionDemo" class="effect-demo motion-sample" aria-label="动效自动演示" @pointerenter="motionPaused = true" @pointerleave="motionPaused = false" @focusin="motionPaused = true" @focusout="motionPaused = false">
          <apple-accordion v-model="motionDemoOpened" multiple :items="motionDemoItems" />
        </div>
      </apple-card>
      <apple-card id="setting-ripple" class="settings-section" tabindex="-1" aria-labelledby="ripple-heading">
        <div class="settings-section-heading">
          <div>
            <h2 id="ripple-heading"><IconPointer :size="18" aria-hidden="true" />点击波纹</h2>
            <p>让每一次轻点，都有细微的回应。</p>
          </div>
          <apple-button variant="borderless" size="small" icon-only :icon="IconRestore" label="恢复默认点击波纹" @click="apple.ripple.value.set(true)" />
        </div>
        <apple-switch :model-value="rippleAllowed && apple.ripple.value.enabled" :disabled="!rippleAllowed" label="点击波纹" :hint="'减弱动效时自动关闭，可手动开启。\n关闭动效时，无法开启点击波纹。'" @update:model-value="apple.ripple.value.set" />
	      <apple-button style="margin-top: 20px; /*border: 1px solid var(--apple-secondary)*/" variant="borderless">点击测试波纹</apple-button>
      </apple-card>
      <apple-card id="setting-glass" class="settings-section" tabindex="-1" aria-labelledby="glass-heading">
        <div class="settings-section-heading">
          <div>
            <h2 id="glass-heading"><IconAdjustmentsHorizontal :size="18" aria-hidden="true" />玻璃效果</h2>
            <p>调整下拉浮层的底色与模糊程度。</p>
          </div>
          <apple-button variant="borderless" size="small" icon-only :icon="IconRestore" label="恢复默认玻璃效果" @click="resetGlass" />
        </div>
        <div class="glass-controls">
          <div class="setting-control-row">
            <apple-slider :model-value="apple.glass.value.opacity" label="玻璃不透明度" :min="0" :max="100" :step="0.1" :format-value="formatOpacity" @update:model-value="setGlassOpacity" />
            <apple-button variant="borderless" size="small" icon-only :icon="IconRestore" label="恢复默认玻璃不透明度" @click="apple.glass.value.set({ opacity: defaultGlassSettings.opacity })" />
          </div>
          <div class="setting-control-row">
            <apple-slider :model-value="apple.glass.value.blur" label="玻璃模糊" :min="2" :max="22" :step="1" :format-value="formatBlur" @update:model-value="setGlassBlur" />
            <apple-button variant="borderless" size="small" icon-only :icon="IconRestore" label="恢复默认玻璃模糊" @click="apple.glass.value.set({ blur: defaultGlassSettings.blur })" />
          </div>
        </div>
	      <div style="margin-bottom: 16px;">
		      <apple-select v-model="glassPreviewChoice" label="点击查看效果" :items="glassPreviewItems"/>
	      </div>
        <div class="effect-demo glass-sample" aria-label="玻璃效果自动演示">
          <div class="glass-sample-colors" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </apple-card>
    </div>
    </div>
  </apple-container>
  </main>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { IconAdjustmentsHorizontal, IconCheck, IconPalette, IconPointer, IconRestore, IconRipple } from '@tabler/icons-vue'
import { defaultGlassSettings, resolveMotion, useApple, type Motion } from '../../src'

const apple = useApple()
const selectedSetting = ref('theme')
const expandedSettings = ref(['settings', 'appearance'])
const settingsTree = [{ label: '设置', value: 'settings', children: [{
  label: '外观设置', value: 'appearance', children: [
    { label: '主题', value: 'theme' },
    { label: '动效', value: 'motion' },
    { label: '点击波纹', value: 'ripple' },
    { label: '玻璃效果', value: 'glass' },
  ],
}] }]
async function navigateSetting(item: { value: string | number }) {
  await nextTick()
  const card = document.getElementById(`setting-${item.value}`)
  card?.scrollIntoView({ behavior: previewMotion.value === 'full' ? 'smooth' : 'instant', block: 'start' })
  card?.focus({ preventScroll: true })
}
const previewMotion = computed(() => resolveMotion('inherit', apple.motion.value.mode, apple.motion.value.reduced))
const rippleAllowed = computed(() => resolveMotion('inherit', apple.motion.value.mode, apple.motion.value.reduced) !== 'none')
const motionDemo = ref<HTMLElement>()
const rippleDemo = ref<HTMLElement>()
const motionDemoOpened = ref<string[]>([])
const motionDemoItems = [{ label: '预览效果', value: 'preview', content: '折叠面板与所有组件的动画速度、数量都会跟随你选择的动效强度。' }]
const rippleDemoClicks = ref(0)
const rippleDemoItems = [{ label: '试试点击波纹', value: 'ripple-preview' }]
const motionPaused = ref(false)
const ripplePaused = ref(false)
let demoTimer: number | undefined
let releaseTimer: number | undefined
let pressedButton: HTMLButtonElement | undefined
function releaseDemoButton() {
  window.clearTimeout(releaseTimer)
  pressedButton?.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, button: 0 }))
  pressedButton = undefined
}
function playDemos() {
  if (document.hidden || previewMotion.value === 'none') return
  if (!motionPaused.value) motionDemo.value?.querySelector<HTMLButtonElement>('button')?.click()
  if (ripplePaused.value || !apple.ripple.value.enabled) return
  const button = rippleDemo.value?.querySelector<HTMLButtonElement>('button')
  if (!button) return
  releaseDemoButton()
  const rect = button.getBoundingClientRect()
  pressedButton = button
  button.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0, buttons: 1, clientX: rect.x + rect.width / 2, clientY: rect.y + rect.height / 2 }))
  releaseTimer = window.setTimeout(() => {
    releaseDemoButton()
    button.click()
  }, 160)
}
onMounted(() => { demoTimer = window.setInterval(playDemos, 2600) })
onBeforeUnmount(() => {
  window.clearInterval(demoTimer)
  releaseDemoButton()
})
const glassPreviewChoice = ref('1')
const glassPreviewItems = [
  { label: 'Item 1', value: '1', description: 'Item 1' },
  { label: 'Item 2', value: '2', description: 'Item 2' },
]
function formatOpacity(value: number) { return `${Number(value.toFixed(1))}%` }
function formatBlur(value: number) { return `${value}px` }
function setGlassOpacity(opacity: number) { apple.glass.value.set({ opacity }) }
function setGlassBlur(blur: number) { apple.glass.value.set({ blur }) }
const themeNames = [{ label: '浅色', value: 'light' }, { label: '深色', value: 'dark' }, { label: '石墨', value: 'graphite' }, { label: '玫瑰', value: 'rose' }]
const themes = computed(() => [
  { label: '跟随系统', value: 'system', background: `linear-gradient(125deg, ${apple.theme.value.themes.light.tokens.bg} 50%, ${apple.theme.value.themes.dark.tokens.bg} 50%)`, accent: apple.theme.value.current.tokens.accent },
  ...themeNames.map(theme => ({ ...theme, background: apple.theme.value.themes[theme.value].tokens.bg, accent: apple.theme.value.themes[theme.value].tokens.accent })),
])
const themeColors = [
  { token: 'bg', label: '页面背景' }, { token: 'surface', label: '组件背景' },
  { token: 'surface-alt', label: '次级背景' }, { token: 'footer', label: '页脚背景' }, { token: 'text', label: '正文' },
  { token: 'secondary', label: '次级文字' }, { token: 'border', label: '边框' },
  { token: 'accent', label: '强调色' }, { token: 'accent-text', label: '强调色文字' },
  { token: 'success', label: '成功' }, { token: 'warning', label: '警告' }, { token: 'danger', label: '危险' },
]
const motionOptions = [{ label: '自动', value: 'auto' }, { label: '完整', value: 'full' }, { label: '减弱', value: 'reduced' }, { label: '关闭', value: 'none' }]
const motionDescriptions: Record<string, string> = {
  auto: '跟随系统的动态效果偏好，自动调整。',
  full: '呈现完整的过渡与交互动效，同时尊重系统的减少动态效果设置。',
  reduced: '缩短过渡、减少位移，保留必要的反馈。',
  none: '立即呈现每次变化，关闭过渡动画。',
}
function setMotion(value: Motion) { apple.motion.value.set(value) }
function resetGlass() {
  apple.glass.value.reset()
  apple.notify('已恢复默认玻璃效果', { tone: 'success' })
}
function reset() {
  apple.theme.value.resetTokens()
  apple.theme.value.set('light')
  apple.motion.value.set('auto')
  apple.ripple.value.set(true)
  apple.glass.value.reset()
  apple.notify('已恢复默认设置', { tone: 'success' })
}
</script>

<style scoped>
.settings-page { padding-bottom: 40px; }
.settings-sidebar { position: sticky; top: 96px; min-width: 0; }
.settings-sidebar h1 { display: flex; align-items: center; gap: 8px; font-size: 22px; margin: 0 0 24px 8px; }
.settings-sidebar p { color: var(--apple-secondary); font-size: 11px; line-height: 1.7; margin: 24px 8px 0; }
.settings-content { min-width: 0; }
.settings-heading h2 { font-size: 30px; line-height: 1.2; margin: 0; font-weight: 650; }
.settings-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; }
.settings-heading .page-kicker { margin-bottom: 14px; }
.settings-heading > .apple-button { flex-shrink: 0; }
.settings-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 18px; align-items: start; }
.settings-section { min-width: 0; margin: 0; scroll-margin-top: 88px; }
.settings-section:focus-visible { outline: 2px solid var(--apple-accent); outline-offset: 4px; }
.settings-section :deep(> .apple-card__body) { height: 100%; display: flex; flex-direction: column; padding: 12px; }
.settings-section-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 24px; }
.setting-control-row { display: flex; align-items: center; gap: 8px; min-width: 0; }
.setting-control-row > .apple-field { flex: 1; min-width: 0; }
.setting-control-row > .apple-button, .settings-section-heading > .apple-button { flex-shrink: 0; }
.settings-section h2 { display: flex; align-items: center; gap: 8px; font-size: 21px; line-height: 1.3; }
.settings-section h2 > svg { flex-shrink: 0; }
.settings-section-heading p { margin-top: 9px; }
.settings-card-foot { margin-top: auto; padding-top: 24px; color: var(--apple-secondary); font-size: 11px; line-height: 1.7; }
#setting-theme { grid-row: span 3; overflow: visible; }
#setting-theme:has([data-apple-popup-open]) { z-index: 2; }
.theme-colors { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 16px 28px; margin-top: 24px; }
.theme-colors :deep(.apple-field) { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; }
.theme-colors :deep(.apple-color__value) { font-size: 12px; }
.theme-colors :deep(.apple-color-menu) { inset-inline-start: auto; inset-inline-end: 0; }
.theme-picker { display: flex; flex-wrap: wrap; gap: 10px; }
.theme-choice { flex: 0 0 112px; max-width: 100%; min-width: 0; padding: 6px; border: 1px solid var(--apple-border); border-radius: 10px; }
.theme-choice.selected { border-color: var(--apple-accent); outline: 1px solid var(--apple-accent); }
.theme-choice:focus-visible { outline: 3px solid color-mix(in srgb, var(--apple-accent) 65%, transparent); outline-offset: 3px; }
.theme-choice :deep(.apple-link__content) { flex-direction: column; width: 100%; gap: 9px; }
.theme-swatch { height: 62px; padding: 12px; }
.theme-label { color: var(--apple-text); font-size: 11px; }
.settings-note { margin: 16px 0 0; }
.effect-demo { position: relative; min-height: 144px; border-radius: 12px; overflow: hidden; background: transparent; margin-top: 20px; }
.motion-sample { display: flex; align-items: flex-start; flex: 1; min-height: 140px; }
.motion-sample :deep(.apple-accordion) { width: 100%; }
.motion-sample :deep(.apple-accordion h3) { font-size: 14px; }
.motion-sample :deep(.apple-accordion__content) { font-size: 12px; }
.ripple-sample { flex: 1; margin-block: auto; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 16px; padding: 20px; }
.ripple-sample :deep(.apple-list-size) { width: 100%; border-radius: 12px; background: var(--apple-surface); }
.ripple-sample :deep(.apple-list__item) { padding-inline: 16px; }
.ripple-click-count { color: var(--apple-secondary); font-size: 11px; }
.glass-sample { min-height: 156px; display: grid; place-items: center; margin: 0 0 20px; isolation: isolate; }
.glass-sample-colors { position: absolute; inset: -40px; display: flex; align-items: center; justify-content: center; gap: 20px; animation: sample-glass 6s ease-in-out infinite; }
.glass-sample-colors span { width: 95px; height: 95px; flex-shrink: 0; border-radius: 28px; background: #82b6ef; transform: rotate(-20deg); }
.glass-sample-colors span:nth-child(2) { background: #e9aa99; width: 72px; height: 120px; transform: rotate(25deg); }
.glass-sample-colors span:nth-child(3) { background: #ada1e2; border-radius: 50%; }
.glass-sample-panel { position: relative; display: grid; grid-template-columns: 20px 1fr; gap: 12px; width: 168px; padding: 18px; border: 1px solid var(--apple-border); border-radius: 12px; background: rgb(var(--apple-glass-rgb, 255 255 255) / var(--apple-glass-opacity, .5)); backdrop-filter: blur(var(--apple-glass-blur, 12px)) saturate(2); -webkit-backdrop-filter: blur(var(--apple-glass-blur, 12px)) saturate(2); font-size: 12px; }
.glass-sample-panel i { grid-column: 1 / -1; height: 5px; width: 100%; border-radius: 4px; background: currentColor; opacity: .15; }
.glass-sample-panel i:last-child { width: 65%; }
@keyframes sample-glass { 0%, 100% { transform: translateX(-32px) rotate(-8deg); } 50% { transform: translateX(32px) rotate(8deg); } }
@keyframes sample-reduced { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }
.settings-page[data-preview-motion=reduced] .glass-sample-colors { animation-name: sample-reduced; }
.settings-page[data-preview-motion=none] .glass-sample-colors { animation: none; }
.glass-controls { display: grid; gap: 24px; margin-bottom: 24px; }
.glass-controls .setting-control-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
}
.glass-controls .setting-control-row > .apple-field {
  display: grid;
  grid-column: 1;
  grid-row: 1 / 3;
  grid-template-rows: subgrid;
}
.glass-controls .setting-control-row > .apple-button { grid-area: 2 / 2; height: 44px; }
.glass-controls :deep(.apple-slider__value) { min-width: 58px; }

@media (max-width: 900px) {
  .settings-sidebar { position: static; }
  .settings-sidebar h1 { margin-bottom: 0; }
  .settings-sidebar p, .settings-sidebar nav { display: none; }
}
@media (max-width: 640px) {
  .settings-heading h2 { font-size: 26px; }
  .settings-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .settings-heading { align-items: flex-start; flex-direction: column; gap: 16px; }
  .settings-section :deep(> .apple-card__body) { padding: 10px 6px; }
}
</style>
