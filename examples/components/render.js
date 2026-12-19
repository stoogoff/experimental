
export default {
	computed: {
		render() {
			return `
				<h3>Render Component</h3>
				<p>This is some text about <strong>${this.parent.data.name} ${this.parent.data.familyName}</strong> which is rendered in a <code>computed</code> property from the parent property values.</p>
				<p>Placing this component within a different parent component would change the displayed properties.</p>
			`
		},
	},

	mounted() {
		this.parent.data.on(() => this.emit())
	},
}
