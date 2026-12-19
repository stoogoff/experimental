
import { computed, model, ChangeEvent } from '../signals/index.js'
import { isFunction } from '../utils/assert.js'

export class Component {
	constructor(node, component, scope) {
		this.node = node
		this.parent = scope

		// lifecycle events
		this.created = () => {}
		this.mounted = () => {}

		// created data model
		this.data = model(component.data ?? {})

		// create computed values
		this.computed = {}

		if(component.computed) {
			Object.keys(component.computed).forEach(comp => {
				this.computed[comp] = computed(component.computed[comp].bind(this), [this.data])
			})
		}

		const skipProperties = ['data', 'computed', 'node', 'parent', 'emit']

		// add methods
		Object.keys(component).forEach(key => {
			if(skipProperties.includes(key)) {
				return
			}

			this[key] = isFunction(component[key]) ? component[key].bind(this) : component[key]
		})

		this.created()
	}

	emit() {
		this.data.dispatchEvent(new ChangeEvent(this.data))
	}
}
