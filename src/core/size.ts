import { getCurrentInstance, inject, type InjectionKey, type PropType, type Ref } from 'vue'

export const appleSizes = ['xs', 's', 'm', 'l', 'xl'] as const
export type AppleSize = typeof appleSizes[number]
export type AppleSizeName = AppleSize | 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'

const aliases: Record<AppleSizeName, AppleSize> = {
  xs: 'xs', s: 's', m: 'm', l: 'l', xl: 'xl',
  'extra-small': 'xs', small: 's', medium: 'm', large: 'l', 'extra-large': 'xl',
}

export function normalizeSize(size: AppleSizeName | number = 'm'): AppleSize {
  return typeof size === 'string' ? aliases[size] ?? 'm' : 'm'
}

export const sizeProps = { size: { type: String as PropType<AppleSizeName>, default: 'm' } }
export const pixelSizeProps = { size: { type: [String, Number] as PropType<AppleSizeName | number>, default: 'm' } }
export const sizeAttrs = (size: AppleSizeName | number) => ({ 'data-apple-size': normalizeSize(size) })

export const inputSizeKey: InjectionKey<Readonly<Ref<AppleSizeName>>> = Symbol.for('apptify.input-size')

export function useInputActionSize(props: { size: AppleSizeName }) {
  const inherited = inject(inputSizeKey, null)
  const instance = getCurrentInstance()!
  return () => instance.vnode.props?.size == null ? inherited?.value ?? props.size : props.size
}

export const controlHeights: Record<AppleSize, number> = { xs: 24, s: 28, m: 36, l: 44, xl: 52 }
export const rowHeights: Record<AppleSize, number> = { xs: 28, s: 34, m: 40, l: 48, xl: 56 }

export function sizePixels(size: AppleSizeName | number, kind: 'avatar' | 'spinner' = 'avatar'): number {
  if (typeof size === 'number') return Math.max(kind === 'avatar' ? 16 : 1, size)
  const values = kind === 'avatar' ? { xs: 24, s: 32, m: 40, l: 48, xl: 64 } : { xs: 14, s: 18, m: 22, l: 28, xl: 36 }
  return values[normalizeSize(size)]
}
