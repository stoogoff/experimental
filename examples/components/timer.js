
export default {
	data: {
		count: 0,
		timer: null,
	},

	computed: {
		active() {
			return this.data.timer.value !== null
		}
	},

	start() {
		if(!this.data.timer.value) {
			this.data.timer.value = setInterval(() => this.data.count.value++, 1000)
		}
	},

	stop() {
		if(this.data.timer.value) {
			clearInterval(this.data.timer.value)
			this.data.timer.value = null
		}
	},

	reset() {
		this.stop()
		this.data.count.value = 0
	},
}
