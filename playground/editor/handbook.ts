import type { ApiDefinition, ComponentDocument } from './contract'

export const sizeProperty: ApiDefinition = {
  "name": "size",
  "type": "'xs' | 's' | 'm' | 'l' | 'xl' | 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'",
  "default": "\"m\"",
  "description": "组件尺寸：xs、s、m（默认）、l、xl；也接受 extra-small、small、medium、large、extra-large。"
}
export const pixelSizeProperty: ApiDefinition = { ...sizeProperty, type: `${sizeProperty.type} | number`, description: `${sizeProperty.description}数字表示自定义像素尺寸。` }

type Definition = Omit<ComponentDocument, 'props' | 'events' | 'slots' | 'methods'> & {
  props: (ApiDefinition & { required?: boolean })[]
  events: ApiDefinition[]
  slots: ApiDefinition[]
  methods: ApiDefinition[]
}

export function defineHandbook(definition: Definition): ComponentDocument {
  const entries = (group: string, list: ApiDefinition[]) => list.map(entry => ({
    ...entry,
    id: `${group}-${entry.name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[^\w-]+/g, '-').replace(/-+$/, '').toLowerCase()}`,
  }))
  return {
    ...definition,
    props: entries('prop', definition.props),
    events: entries('event', definition.events),
    slots: entries('slot', definition.slots),
    methods: entries('method', definition.methods),
  }
}
