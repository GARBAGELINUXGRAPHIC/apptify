<template>
  <apple-popover v-model="opened" label="用户菜单" align="end" :width="280" panel-class="user-popup">
    <template #activator>
      <apple-link as="button" class="user-trigger user-account-trigger" icon-only label="打开用户菜单" title="用户菜单"><IconUser :size="20" /></apple-link>
    </template>
    <div class="user-summary">
      <apple-avatar name="林初" :size="48" />
      <div><strong>林初 <small>演示账户</small></strong><span>lin.chu@example.com</span></div>
    </div>
    <div class="user-menu-list">
      <apple-link as="button" @click="showProfile"><IconUser :size="17" /><span>个人资料</span><IconArrowUpRight :size="14" aria-hidden="true" /></apple-link>
      <router-link v-slot="{ href, navigate, isExactActive }" to="/settings" custom>
        <apple-link :href="href" :aria-current="isExactActive ? 'page' : undefined" @click="opened = false; navigate($event)"><IconAdjustmentsHorizontal :size="17" /><span>偏好设置</span><IconArrowUpRight :size="14" aria-hidden="true" /></apple-link>
      </router-link>
    </div>
    <div class="user-menu-list user-menu-examples">
      <apple-link as="button" @click="openAuth('login')"><IconLogin :size="17" /><span>登录 <small>Login</small></span><em>示例</em></apple-link>
      <apple-link as="button" @click="openAuth('register')"><IconUserPlus :size="17" /><span>注册 <small>Register</small></span><em>示例</em></apple-link>
    </div>
  </apple-popover>
  <apple-dialog v-model="authOpen" class="user-auth-dialog" :width="560" :title="authMode === 'login' ? '登录示例' : '注册示例'" :show-footer="false" @after-close="password = ''">
    <template #title>
      <span class="user-auth-heading">
        <span class="user-auth-symbol" aria-hidden="true">a</span>
        <span>{{ authMode === 'login' ? '登录或切换用户' : '创建账户' }}</span>
      </span>
    </template>
    <apple-form :key="authMode" class="user-auth-form" @submit="submitAuth">
      <apple-input v-if="authMode === 'register'" ref="nameInput" v-model="name" label="姓名" autocomplete="name" required>
        <template #prefix><IconUser :size="18" aria-hidden="true" /></template>
      </apple-input>
      <apple-input ref="emailInput" v-model="email" label="电子邮箱" type="email" autocomplete="email" placeholder="name@example.com" required>
        <template #prefix><IconMail :size="18" aria-hidden="true" /></template>
      </apple-input>
      <div class="user-auth-password">
        <apple-input v-model="password" label="密码" type="password" :autocomplete="authMode === 'login' ? 'current-password' : 'new-password'" required>
          <template #prefix><IconLock :size="18" aria-hidden="true" /></template>
        </apple-input>
        <apple-link as="button" v-if="authMode === 'login'" class="user-auth-forgot" @click="showAuthEntry('forgot')">忘记密码？</apple-link>
      </div>
      <p class="user-auth-note">这是表单交互示例，尚未接入账户服务。填写内容不会提交到服务器。</p>
      <div class="user-auth-actions">
        <apple-button class="user-auth-submit" type="submit">{{ authMode === 'login' ? '体验登录' : '体验注册' }}</apple-button>
        <apple-button class="user-auth-email" variant="outline" @click="showAuthEntry('email')">邮箱验证码登录</apple-button>
      </div>
    </apple-form>
    <div class="user-auth-alternatives">
      <apple-link href="#" @click.prevent="switchAuthMode">
        {{ authMode === 'login' ? '注册账户' : '已有账户？登录' }}<IconArrowUpRight :size="14" aria-hidden="true" />
      </apple-link>
    </div>
  </apple-dialog>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { IconArrowUpRight, IconLock, IconLogin, IconMail, IconAdjustmentsHorizontal, IconUserPlus, IconUser } from '@tabler/icons-vue'
import { useApple } from '../../src'

const apple = useApple()
const route = useRoute()
const opened = ref(false)
const authOpen = ref(false)
const authMode = ref<'login' | 'register'>('login')
const name = ref('')
const email = ref('')
const password = ref('')
const nameInput = ref<{ focus: () => void } | null>(null)
const emailInput = ref<{ focus: () => void } | null>(null)
watch(() => route.path, () => { opened.value = false; authOpen.value = false })

function openAuth(mode: 'login' | 'register') {
  opened.value = false
  authMode.value = mode
  name.value = email.value = password.value = ''
  authOpen.value = true
}
function submitAuth() {
  authOpen.value = false
  password.value = ''
  apple.notify(authMode.value === 'login' ? '登录示例已完成' : '注册示例已完成', { tone: 'success' })
}
async function switchAuthMode() {
  authMode.value = authMode.value === 'login' ? 'register' : 'login'
  password.value = ''
  await nextTick()
  const firstInput = authMode.value === 'register' ? nameInput.value : emailInput.value
  firstInput?.focus()
}
function showAuthEntry(entry: 'forgot' | 'email') {
  apple.notify(entry === 'forgot'
    ? '找回密码尚未接入账户服务，此示例不会发送重置邮件。'
    : '邮箱验证码登录尚未接入账户服务，此示例不会发送验证码。')
}
function showProfile() {
  opened.value = false
  apple.dialog({ title: '个人资料', message: '林初 · lin.chu@example.com\n这是用于展示账户菜单的演示资料。', confirmText: '知道了', cancelText: '' })
}
</script>

<style>
.user-popup.apple-popover { border-radius: 24px; background: var(--apple-surface); -webkit-backdrop-filter: none; backdrop-filter: none; }
.user-menu-list { width: 100%; border-top: 1px solid var(--apple-border); }
.user-menu-list > .apple-link { display: flex; box-sizing: border-box; width: 100%; min-height: 44px; margin: 0; padding: 12px 18px; color: var(--apple-text); font-weight: 400; line-height: inherit; text-align: start; }
.user-menu-list > .apple-link:first-child { padding-top: calc(12px + var(--apple-menu-edge)); }
.user-menu-list > .apple-link:last-child { padding-bottom: calc(12px + var(--apple-menu-edge)); }
.user-menu-list > .apple-link:focus-visible { outline: 3px solid var(--apple-accent); outline-offset: -3px; }
.user-menu-list > .apple-link:hover:not([aria-disabled=true]) { background: var(--apple-hover); color: var(--apple-text); }
.user-menu-list > .apple-link:active:not([aria-disabled=true]) { background: var(--apple-pressed); }
.user-menu-list .apple-link__content { width: 100%; justify-content: flex-start; gap: 11px; }
.user-menu-list .apple-link__content > span { flex: 1; }
.user-menu-list svg, .user-menu-list small, .user-menu-list em { color: var(--apple-secondary); }
.user-menu-list small { margin-left: 5px; font-size: 11px; }
.user-menu-list em { font-size: 10px; font-style: normal; }
.user-trigger.user-account-trigger { width: 44px; height: 44px; border: 0; background: transparent; }
.user-trigger.user-account-trigger:focus-visible { outline: 3px solid var(--apple-accent); outline-offset: 2px; }
.user-auth-dialog.apple-modal { border-radius: 24px; background: var(--apple-surface); -webkit-backdrop-filter: none; backdrop-filter: none; }
.user-auth-dialog.apple-dialog > .apple-modal-header:has(> .apple-overlay-icon) {
  position: relative;
  justify-content: center;
  padding: 40px 44px 32px;
}
.user-auth-dialog.apple-dialog > .apple-modal-header:has(> .apple-overlay-icon) > .apple-modal-heading {
  position: static;
  width: 100%;
  padding-inline-start: 0;
  text-align: center;
}
.user-auth-dialog .apple-modal-heading h2 { font-size: 30px; line-height: 1.35; }
.user-auth-dialog .apple-modal-header > .apple-overlay-icon { position: absolute; top: 8px; right: 8px; }
.user-auth-heading { display: flex; flex-direction: column; align-items: center; gap: 22px; }
.user-auth-symbol { display: grid; place-items: center; box-sizing: border-box; width: 64px; height: 64px; padding-bottom: 8px; border-radius: 16px; background: var(--apple-text); color: var(--apple-surface); font: 600 56px/1 Georgia, serif; }
.user-auth-dialog .apple-modal-body { padding: 0 64px 36px; }
.user-auth-form .apple-form__fields { gap: 20px; }
.user-auth-password { position: relative; }
.user-auth-password .apple-field__label { padding-right: 110px; }
.user-auth-password .user-auth-forgot { position: absolute; top: -12px; right: -8px; min-height: 44px; padding: 8px; font-size: 12px; }
.user-auth-dialog .user-auth-note { margin: 8px 0 20px; font-size: 13px; line-height: 1.75; }
.user-auth-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.user-auth-actions .apple-button { width: 100%; padding-inline: 12px; border-radius: var(--apple-radius, 8px); font-size: 14px; }
.user-auth-alternatives { display: flex; justify-content: center; margin-top: 24px; font-size: 13px; }
@media (max-width: 480px) {
  .user-auth-dialog.apple-dialog > .apple-modal-header:has(> .apple-overlay-icon) { padding: 28px 24px 22px; }
  .user-auth-dialog .apple-modal-body { padding: 0 20px 22px; }
  .user-auth-dialog .apple-modal-heading h2 { font-size: 22px; }
  .user-auth-actions { gap: 8px; }
  .user-auth-actions .apple-button { padding-inline: 8px; font-size: 12px; }
  .user-auth-dialog .user-auth-note { margin-block: 0 8px; }
}
</style>
