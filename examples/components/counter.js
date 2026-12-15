
import { signal } from '../../src/signals/index.js'

export default {
	count: signal(0),

	data: {
		count: 0,
	},

	computed: {
		cssClass() {
			if(this.data.count === 0) return 'blue'

			return this.data.count > 0 ? 'green' : 'red' 
		}
	},

	increment() {
		console.log(this)

		this.data.count++
		this.count.value++ 
	},

	decrement() {
		this.data.count--
		this.count.value--
	},
}
