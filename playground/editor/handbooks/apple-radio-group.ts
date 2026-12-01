import { defineHandbook, sizeProperty } from '../handbook'

export default defineHandbook({
  "name": "AppleRadioGroup",
  "source": "src/components/forms.ts",
  "props": [
    sizeProperty,
    {
      "name": "label",
      "type": "string",
      "default": "\"\"",
      "description": "控件名称或区域的可访问名称。无可见名称时应提供 aria-label。"
    },
    {
      "name": "hint",
      "type": "string",
      "default": "\"\"",
      "description": "字段帮助文字；error 非空时优先显示错误，帮助文字暂时隐藏。"
    },
    {
      "name": "error",
      "type": "string",
      "default": "\"\"",
      "description": "显示字段错误和错误样式，不会自行执行校验或阻止表单提交。"
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": "false",
      "description": "禁用控件的交互。选项自身的 disabled 仍然独立生效。"
    },
    {
      "name": "loading",
      "type": "boolean",
      "default": "false",
      "description": "显示忙碌状态；表单控件在加载时禁止编辑或选择。"
    },
    {
      "name": "required",
      "type": "boolean",
      "default": "false",
      "description": "为字段添加必填标记并传递必填约束；不会自动生成 error 文本。"
    },
    {
      "name": "motion",
      "type": "'inherit' | 'auto' | 'full' | 'reduced' | 'none'",
      "default": "\"inherit\"",
      "description": "局部动效偏好。inherit 跟随外层；全局与系统的减少动效设置仍是上限。"
    },
    {
      "name": "items",
      "type": "AppleOption[]",
      "default": "[]",
      "description": "单选项数组：{ label: string; value: string | number; disabled?: boolean }[]。"
    },
    {
      "name": "modelValue",
      "type": "string | number | null",
      "default": "null",
      "description": "当前值。使用 v-model 同步组件发出的 update:modelValue。"
    },
    {
      "name": "inline",
      "type": "boolean",
      "default": "false",
      "description": "将原生单选按钮横向排列。"
    },
    {
      "name": "name",
      "type": "string",
      "default": "undefined",
      "description": "原生 radio 组名称，省略时自动生成；表单提交时使用此名称。"
    }
  ],
  "events": [
    {
      "name": "update:modelValue",
      "type": "(value: string | number | null) => void",
      "description": "交互更新时发出新模型值；可使用 v-model 接收。"
    },
    {
      "name": "change",
      "type": "(value: string | number | null) => void",
      "description": "用户提交选择或调整时发出当前值；直接从父组件赋值不会主动发出此事件。"
    }
  ],
  "slots": [],
  "methods": [],
  "notes": [
    "字段名称、帮助和错误文字只用于说明。直接操作控件；原生 name、autocomplete 等属性需按实际输入类型使用。"
  ]
})
