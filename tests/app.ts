import { createApp, defineComponent, h, ref } from 'vue'
import { SignatureMaker, type SignatureDetail } from '../src'

const events: { type: string; base64: string | null }[] = []

;(window as any).events = events

const App = defineComponent({
	setup() {
		const label = ref('Sign')
		const model = ref<string | null>(null)

		;(window as any).setLabel = (value: string) => (label.value = value)
		;(window as any).getModel = () => model.value

		return () =>
			h('div', [
				h(SignatureMaker, {
					class: 'my-signature',
					withUpload: false,
					saveButtonText: label.value,
					saveButtonClass: 'btn',
					saveButtonDisabledClass: 'btn-disabled',
					saveButtonsDisabledStyle: 'opacity: 0.5;',
					modelValue: model.value,
					'onUpdate:modelValue': (value: string | null) => (model.value = value),
					onSave: (detail: SignatureDetail) => events.push({ type: 'save', base64: detail.base64 }),
					onChange: (detail: SignatureDetail) => events.push({ type: 'change', base64: detail.base64 }),
					...((window as any).props || {}),
				}),
			])
	},
})

createApp(App).mount('#root')
