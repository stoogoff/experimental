
import { isArray } from '../utils/assert.js'
import { ChangeEvent, PropertyEvent } from './events.js'
import { list } from './list.js'
import { signal } from './signal.js'
import { handlesChange } from './utils.js'

export class Model extends EventTarget {
	#keys = []

	constructor(data) {
		super()

		this.#keys = Object.keys(data)

		this.#keys.forEach(prop => {
			if(handlesChange(data[prop])) {
				this[prop] = data[prop]
			}
			else if(isArray(data[prop])) {
				this[prop] = list(data[prop])
			}
			else {
				this[prop] = signal(data[prop])
			}

			this[prop].on(({ detail }) => {
				this.dispatchEvent(new ChangeEvent(this))
				this.dispatchEvent(new PropertyEvent(prop, detail.value))
			})
		})
	}

	on(fn, property) {
		const event = property ? PropertyEvent.EventKey(property) : ChangeEvent.EventKey

		this.addEventListener(event, fn)

		return () => this.removeEventListener(event, fn)
	}

	toJson() {
		const output = {}

		this.#keys.forEach(key => {
			output[key] = this[key].valueOf()
		})

		return output
	}
}

export const model = data => new Model(data)
