
export default {
	// becomes a model instance
	// accessible as data.count OR data.count.value
	data: {
		count: 0,
	},

	// becomes a computed(fn, [data]) where fn is bound to the component
	// accessible as computed.cssClass
	// the single arg is this.data
	computed: {
		cssClass(_model) {
			if(this.data.count.value === 0) return 'blue'

			return this.data.count.value > 0 ? 'green' : 'red' 
		}
	},

	// any functions are available to events
	// they receive the Javascript event instance and the current context as args
	increment(_evt, _context) {
		this.data.count.value++
	},

	decrement(_evt, _context) {
		this.data.count.value--
	},
}
