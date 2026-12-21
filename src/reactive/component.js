
import { computed, model, ChangeEvent } from '../signals/index.js'
import { isFunction, throwIfNull } from '../utils/assert.js'

export class Component {
	constructor(node, component, scope) {
		throwIfNull(node, 'node')
		throwIfNull(component, 'component')

		this.node = node
		this.parent = scope

		// lifecycle events
		this.created = () => {}
		this.mounted = () => {}

		// created data model
		this.data = model(component.data ?? {})

		// copy methods and other keys across early so computed values
		// can make use of them
		const skipProperties = ['data', 'computed', 'node', 'parent', 'emit']

		Object.keys(component).forEach(key => {
			if(skipProperties.includes(key)) {
				return
			}

			// bind methods to this so the component is always `this` in the code
			this[key] = isFunction(component[key]) ? component[key].bind(this) : component[key]
		})

		// create computed values
		this.computed = {}

		if(component.computed) {
			Object.keys(component.computed).forEach(comp => {
				this.computed[comp] = computed(component.computed[comp].bind(this), [this.data])
			})
		}

		this.created()
	}

	emit() {
		this.data.dispatchEvent(new ChangeEvent(this.data))
	}
}
