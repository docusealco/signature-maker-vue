<p align="center">
  <a href="https://www.docuseal.com/online-signature" target="_blank">
    <img width="600" height="356" src='https://github.com/user-attachments/assets/305904a9-291f-416d-ac32-baaf22970450' alt='Signature Maker'>
  </a>
</p>

# Signature Maker Vue

Vue 3 component that lets users draw, type or upload their signature and returns it as a PNG. A thin wrapper around the [signature-maker-js](https://github.com/docusealco/signature-maker-js) web component.

[Live demo](https://www.docuseal.com/online-signature) · [Documentation](https://www.docuseal.com/docs/embedded/signature#vue) · [JS](https://github.com/docusealco/signature-maker-js) · [React](https://github.com/docusealco/signature-maker-react)

## Installation

```bash
npm install @docuseal/signature-maker-vue
# or
yarn add @docuseal/signature-maker-vue
```

Requires Vue 3.3 or newer. Works with server-side rendering.

## Usage

No handlers needed: the Submit button downloads the signature as a PNG.

```vue
<template>
  <SignatureMaker :download-on-save="true" />
</template>

<script setup>
import { SignatureMaker } from '@docuseal/signature-maker-vue'
</script>
```

Handle the signature when the user clicks Submit:

```vue
<template>
  <SignatureMaker @save="handleSave" />
</template>

<script setup>
import { SignatureMaker } from '@docuseal/signature-maker-vue'

const handleSave = (detail) => {
  fetch('/save-signature', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ file: detail.base64 }),
  })
}
</script>
```

Embed in a form without the Submit button. `v-model` holds the base64 PNG, or `null` while empty:

```vue
<template>
  <form @submit.prevent="handleSubmit">
    <input v-model="name" name="name" type="text" />
    <SignatureMaker v-model="signatureBase64" :with-submit="false" />
    <button type="submit">Submit</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { SignatureMaker } from '@docuseal/signature-maker-vue'

const name = ref('')
const signatureBase64 = ref(null)

const handleSubmit = () => {
  fetch('/submit-form', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name.value, signature: signatureBase64.value }),
  })
}
</script>
```

Restyle with CSS classes and translate the labels. A full DaisyUI example:

```vue
<template>
  <div class="app">
    <SignatureMaker
      class="block my-8"
      save-button-text="Télécharger"
      undo-button-text="Annuler"
      clear-button-text="Clair"
      draw-type-button-text="Dessiner"
      text-type-button-text="Type"
      upload-type-button-text="Télécharger"
      text-input-placeholder="Tapez votre signature ici"
      type-buttons-container-class="flex gap-2 mb-4 justify-center"
      draw-type-button-class="flex items-center justify-center py-3 w-40 uppercase border-neutral-focus space-x-2 border rounded-3xl cursor-pointer hover:bg-neutral hover:text-white hover:font-semibold"
      draw-type-button-active-class="bg-neutral text-white font-semibold"
      text-type-button-class="flex items-center justify-center py-3 w-40 uppercase border-neutral-focus space-x-2 border rounded-3xl cursor-pointer hover:bg-neutral hover:text-white hover:font-semibold"
      text-type-button-active-class="bg-neutral text-white font-semibold"
      upload-type-button-class="flex items-center justify-center py-3 w-40 uppercase border-neutral-focus space-x-2 border rounded-3xl cursor-pointer hover:bg-neutral hover:text-white hover:font-semibold"
      upload-type-button-active-class="bg-neutral text-white font-semibold"
      text-input-class="input mb-4 input-bordered bg-white text-2xl w-full h-14 rounded-2xl"
      canvas-class="bg-white border border-base-300 rounded-2xl w-full"
      undo-button-class="btn btn-outline btn-sm font-medium"
      clear-button-class="btn btn-outline btn-sm font-medium"
      save-button-class="btn btn-neutral text-white text-base w-full"
    />
  </div>
</template>

<script>
import { SignatureMaker } from '@docuseal/signature-maker-vue';

export default {
  name: 'App',
  components: {
    SignatureMaker,
  },
};
</script>
```

## Events

| Event | When | Argument |
|---|---|---|
| `save` | Submit button clicked | `{ base64, blob }` |
| `change` | Signature drawn, typed, uploaded or cleared | `{ base64, blob }`, both `null` when empty |
| `update:model-value` | Same as `change` | `base64` or `null`, drives `v-model` |

A template ref gives access to the underlying element through `$el`, with `enableDrawPanel()`, `enableTextPanel()`, `enableUploadPanel()` and the [signature_pad](https://github.com/szimek/signature_pad) instance as `pad`. TypeScript declarations are included; the payload type is `SignatureDetail`:

```ts
import type { SignatureDetail } from '@docuseal/signature-maker-vue'

const handleSave = (detail: SignatureDetail) => console.log(detail.base64)
```

## Props

Behavior:

| Prop | Default | Description |
|---|---|---|
| `with-drawn` | `true` | Show the Draw tab |
| `with-typed` | `true` | Show the Type tab |
| `with-upload` | `true` | Show the Upload tab |
| `with-color-select` | `true` | Show the pen color picker |
| `with-submit` | `true` | Show the Submit button |
| `download-on-save` | `false` | Download the PNG on Submit |
| `font-url` | Dancing Script | WOFF font used for typed signatures |
| `model-value` | `null` | Base64 PNG, use through `v-model` |

Labels: `save-button-text`, `undo-button-text`, `clear-button-text`, `draw-type-button-text`, `text-type-button-text`, `upload-type-button-text`, `text-input-placeholder`.

Styles: every element below accepts `<element>-class` and `<element>-style` (a CSS string). A class replaces the default inline styles, a style overrides them. State variants are appended to the base class or style.

| Element | State variants |
|---|---|
| `save-button` | `save-button-disabled-class`, `save-buttons-disabled-style` |
| `draw-type-button`, `text-type-button`, `upload-type-button` | `-active-class`, `-active-style` |
| `undo-button`, `clear-button`, `text-input`, `canvas`, `type-buttons-container`, `control-buttons-container` | |

Example: `draw-type-button-class="tab"` plus `draw-type-button-active-class="tab-active"` renders `class="tab tab-active"` while Draw is selected.

## License

MIT
