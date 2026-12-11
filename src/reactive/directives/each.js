
import { createId } from '../../utils/string.js'
import { logger } from '../config.js'
import { directives } from '../directives.js'

import { Emittable } from '../../utils/emittable.js'

class EachComponent extends Emittable {
	constructor(node, value, key = 'data') {
		super()

		this.node = node

		this[key] = value

		// TODO change handlers
		// TODO shouldn't need computed or anything
		// This could just be a Model from the signals package
	}
}

/**
 * The key used to match a list item to the node rendered for it. Items from a
 * signals List have a stable `_id`; anything else (scalars, plain objects) is
 * matched by identity.
 */
const keyOf = value => value?._id ?? value

const valuesOf = context => context.value?.valueOf() ?? []

const createNode = (context, base, value, ref) => {
	logger().log(`each (directive): ${ ref } building`, value, context)

	const clone = base.cloneNode(true)

	// create scope from value or by cloning from the component
	//const newScope = 'clone' in context.scope ? context.scope.clone(value) : value
	const newScope = new EachComponent(clone, value, context.loopProperty, )
	// TODO I don't think value is ever used...
	// TODO wait a minute, this is the cause behind having to add on: () => {} noop functions in TOR

	logger().log(`each (directive): ${ ref } creating new scope`, newScope)

	directives.loadDirectivesForNode(clone, newScope)

	return clone
}

const createEntry = (context, base, value, ref) => ({
	key: keyOf(value),
	value,
	node: createNode(context, base, value, ref),
})

// TODO this needs to be able to handle lists of scalars as well as lists of objects
// e.g. l = [1, 2, 3] <li data-q-each="list" data-q-text="."></li>
// but this would be better handled as <li data-q-each="item in list" data-q-text="item"></li>
export const each = (context) => {
	const ref = `each-${ createId(10) }`
	const base = context.node.cloneNode(true)

	// a comment node marks where the list lives in the DOM, so items can always
	// be inserted in the right place, even when the list is empty
	const anchor = document.createComment(` each: ${ context.property } `)

	// the entries currently rendered, in DOM order
	let rendered = valuesOf(context).map(value => createEntry(context, base, value, ref))

	logger().log(`each (directive): ${ ref } building`, context, rendered)

	context.node.replaceWith(anchor, ...rendered.map(({ node }) => node))

	context.on(() => {
		const values = valuesOf(context)

		logger().log(`each (directive): ${ ref } rebuilding`, context, values)

		// group the existing entries by key; a key can appear more than once
		// in a list of scalars, so each key holds a queue of entries
		const available = new Map()

		rendered.forEach(entry => {
			const entries = available.get(entry.key) ?? []

			entries.push(entry)
			available.set(entry.key, entries)
		})

		let lastNode = anchor

		rendered = values.map(value => {
			const key = keyOf(value)
			let entry = available.get(key)?.shift()

			if(entry && entry.value !== value) {
				// same item but its data has been replaced, so rebuild its node
				logger().log(`each (directive): ${ ref } rebuilding '${ key }' — changed value replacing`)

				entry.node.remove()
				entry = null
			}

			if(!entry) {
				entry = createEntry(context, base, value, ref)
			}

			// only touch the DOM if the node isn't already in the right place
			if(lastNode.nextSibling !== entry.node) {
				lastNode.after(entry.node)
			}

			lastNode = entry.node

			return entry
		})

		// remove nodes for items which are no longer in the list
		available.forEach(entries => entries.forEach(({ node }) => node.remove()))
	})

	return true
}
