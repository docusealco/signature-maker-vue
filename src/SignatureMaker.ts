import { defineComponent, h, type PropType } from 'vue'
import '@docuseal/signature-maker-js'
import type { SignatureDetail, SignatureMakerElement } from '@docuseal/signature-maker-js'

export type { SignatureDetail, SignatureMakerElement }

const optionalString = { type: String as PropType<string>, required: false, default: undefined } as const
const optionalBoolean = { type: Boolean as PropType<boolean>, required: false, default: undefined } as const

const ATTRIBUTE_OVERRIDES: Record<string, string> = { saveButtonsDisabledStyle: 'data-save-button-disabled-style' }

const toAttributeName = (prop: string) => ATTRIBUTE_OVERRIDES[prop] || `data-${prop.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)}`

export const SignatureMaker = defineComponent({
	name: 'SignatureMaker',
	props: {
		modelValue: { type: String as PropType<string | null>, required: false, default: null },
		downloadOnSave: optionalBoolean,
		withTyped: optionalBoolean,
		withDrawn: optionalBoolean,
		withUpload: optionalBoolean,
		withColorSelect: optionalBoolean,
		withSubmit: optionalBoolean,
		fontUrl: optionalString,
		controlButtonsContainerClass: optionalString,
		controlButtonsContainerStyle: optionalString,
		saveButtonText: optionalString,
		saveButtonClass: optionalString,
		saveButtonStyle: optionalString,
		saveButtonDisabledClass: optionalString,
		saveButtonsDisabledStyle: optionalString,
		undoButtonText: optionalString,
		undoButtonClass: optionalString,
		undoButtonStyle: optionalString,
		clearButtonText: optionalString,
		clearButtonClass: optionalString,
		clearButtonStyle: optionalString,
		textInputPlaceholder: optionalString,
		textInputClass: optionalString,
		textInputStyle: optionalString,
		canvasClass: optionalString,
		canvasStyle: optionalString,
		typeButtonsContainerClass: optionalString,
		typeButtonsContainerStyle: optionalString,
		drawTypeButtonText: optionalString,
		drawTypeButtonClass: optionalString,
		drawTypeButtonStyle: optionalString,
		drawTypeButtonActiveClass: optionalString,
		drawTypeButtonActiveStyle: optionalString,
		textTypeButtonText: optionalString,
		textTypeButtonClass: optionalString,
		textTypeButtonStyle: optionalString,
		textTypeButtonActiveClass: optionalString,
		textTypeButtonActiveStyle: optionalString,
		uploadTypeButtonText: optionalString,
		uploadTypeButtonClass: optionalString,
		uploadTypeButtonStyle: optionalString,
		uploadTypeButtonActiveClass: optionalString,
		uploadTypeButtonActiveStyle: optionalString,
	},
	emits: {
		save: (detail: SignatureDetail) => !!detail,
		change: (detail: SignatureDetail) => !!detail,
		'update:model-value': (base64: string | null) => base64 === null || typeof base64 === 'string',
	},
	setup(props, { emit }) {
		return () => {
			const attributes: Record<string, unknown> = {
				onSave: (e: CustomEvent<SignatureDetail>) => emit('save', e.detail),
				onChange: (e: CustomEvent<SignatureDetail>) => {
					emit('change', e.detail)
					emit('update:model-value', e.detail.base64)
				},
			}

			for (const [key, value] of Object.entries(props)) {
				if (key !== 'modelValue' && value !== undefined && value !== '') attributes[toAttributeName(key)] = String(value)
			}

			return h('signature-maker', attributes)
		}
	},
})

export default SignatureMaker
