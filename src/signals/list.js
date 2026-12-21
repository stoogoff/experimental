
import { notNumber, isNull, throwIfNull } from '../utils/assert.js'
import { createId } from '../utils/string.js'
import { AddEvent, ChangeEvent, RemoveEvent } from './events.js'

//const mapItem = item => ({ ...item, _id: item._id ?? createId(12) })

export class List extends EventTarget {
	#data = []

	constructor(data) {
		super()

		this.#data = data ?? []//data.map(mapItem)
	}

	[Symbol.iterator]() {
		let index = 0

		return {
			next: () => {
				if(index >= this.#data.length) {
					return { done: true }
				}

				return {
					done: false,
					value: this.#data[index++],
				}
			}
		}
	}

	get length() {
		return this.#data.length
	}

	// replace all items
	set(items) {
		this.#data = items ?? []
		// TODO call remove event on all existing items
		this.dispatchEvent(new ChangeEvent(this.#data))
	}

	// return an item by its index or all items if null
	get(index) {
		if(isNull(index)) {
			return this.#data
		}

		if(notNumber(index)) {
			throw new Error('index must be null or a number')
		}

		if(index >= this.#data.length) {
			throw new Error(`index (${index}) greater than length (${this.#data.length})`)
		}

		return this.#data[index]
	}

	// returns all items with a matching property value
	allByProperty(property, value) {
		throwIfNull(property, 'property')

		return this.#data.filter(item => item[property] === value)
	}

	findByProperty(property, value) {
		throwIfNull(property, 'property')

		return this.#data.find(item => item[property] === value)
	}

	find(fn) {
		throwIfNull(fn, 'fn')

		return this.#data.find(fn)
	}

	filter(fn) {
		throwIfNull(fn, 'fn')

		return this.#data.filter(fn)
	}

	// push an item to the end of the list and return it
	push(item) {
		this.#data.push(item)

		this.dispatchEvent(new AddEvent(item))
		this.dispatchEvent(new ChangeEvent(this.#data))

		return item
	}

	// remove the last item and return it
	pop() {
		const item = this.#data.pop()

		this.dispatchEvent(new RemoveEvent(item))
		this.dispatchEvent(new ChangeEvent(this.#data))

		return item
	}

	// alias for push
	add(item) {
		return this.push(item)
	}

	// remove a specific item from anywhere and return it
	remove(item) {
		this.#data = this.#data.filter(row => item !== row)

		this.dispatchEvent(new RemoveEvent(item))
		this.dispatchEvent(new ChangeEvent(this.#data))

		return item
	}

	indexOf(item) {
		return this.#data.indexOf(item)
	}

	on(fn, eventKey = ChangeEvent.EventKey) {
		this.addEventListener(eventKey, fn)

		return () => this.removeEventListener(eventKey, fn)
	}

	valueOf() {
		return this.#data
	}

	toString() {
		return String(this.#data)
	}
}

export const list = data => new List(data)
