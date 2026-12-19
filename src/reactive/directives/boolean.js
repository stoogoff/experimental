
export function booleanDirective(type, updateNode) {
	return (context) => {
		const invert = context.isInvertedProperty
		const initialValue = context.value?.valueOf() ?? false

		updateNode(context.node, invert ? !initialValue : initialValue)

		context.on(() => {
			const value = context.value?.valueOf() ?? false

			updateNode(context.node, invert ? !value : value)
		})

		return false
	}
}

export const disabled = booleanDirective('disabled', (node, bool) => {
	if(bool) {
		node.setAttribute('disabled', 'disabled')
	}
	else {
		node.removeAttribute('disabled')
	}
})

export const _if = booleanDirective('if', (node, bool) => {

	node.style.display = bool ? '' : 'none'
})
