/* jshint node: true, esversion: 6 */
/* global Vue */
module.exports = function (template) {
	return {
		name: 'EditAttr',
		props: {
			modelValue: {
				type: String,
				required: true
			},
			config: {
				type: Object,
				default: function () {
					return {
						toolbar: []
					};
				}
			},
			global: {
				type: Object,
				required: true
			},
			empty: {
				type: String,
				default: function () {
					return '&nbsp;&nbsp;';
				}
			},
			label: {
				type: String,
				default: function () {
					return "";
				}
			}
		},
		data: function () {
			return {
				output: undefined
			};
		},
		emits: ['update:modelValue'],
		watch: {
			output: function () {
				Vue.nextTick(() => {
					this.$emit('update:modelValue', this.output);
				});
			}
		},
		template: template
	};
};