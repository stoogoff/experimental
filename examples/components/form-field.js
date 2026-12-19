
export default {
	data: {
		input: '',
	},

	mounted() {
		const input = this.node.querySelector('input[type=text]')

		this.data.input.value = input.value
	},

	computed: {
		hasError() {
			return this.data.input.value === ''
		},
	},

	update(evt) {
		this.data.input.value = evt.srcElement.value
	},
}
