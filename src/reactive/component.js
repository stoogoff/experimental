
import { computed, model } from '../signals/index.js'

export class Component {
	constructor(node, component, scope) {
		this.node = node
		this.created = () => {}
		this.mounted = () => {}

		this.data = model(component.data ?? {})
		this.computed = {}

		if(component.computed) {
			Object.keys(component.computed).forEach(comp => {
				this.computed[comp] = computed(component.computed[comp].bind(this), [this.data])
			})
		}

		const skipProperties = ['data', 'computed']

		Object.keys(component).forEach(key => {
			if(skipProperties.includes(key)) {
				return
			}

			this[key] = component[key]
		})

		/*
		// TODO this needs to be replaced with a parent property
		// components should be able to access their parent's scope
		// rather than just dropping the parent scope into the current context
		Object.keys(attributes).forEach(key => {
			this.data[key] = attributes[key]
		})*/
		console.log('parent scope', scope)

		this.parent = scope

		this.created()
	}
}
