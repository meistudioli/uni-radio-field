# uni-radio-field

[![Published on webcomponents.org](https://img.shields.io/badge/webcomponents.org-published-blue.svg)](https://www.webcomponents.org/element/uni-radio-field) [![DeepScan grade](https://deepscan.io/api/teams/16372/projects/32017/branches/1039125/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=16372&pid=32017&bid=1039125)

&lt;uni-radio-field /> is an encapsulated Web Component built upon the foundation of the uniopen design language.

Implementation is straightforward: simply slot a standard input element inside &lt;uni-radio-field />. The component instantly applies a user interface that aligns seamlessly with the uniopen design language guidelines. Furthermore, its visual styles can be dynamically adapted via native HTML attributes or JavaScript properties.

![<radio />](https://blog.lalacube.com/mei/img/preview/uni-radio-field.png)

## Basic Usage

&lt;uni-radio-field /> is a web component. All we need to do is put the required script into your HTML document. Then follow &lt;uni-radio-field />'s html structure and everything will be all set.

- Required Script

  ```html
  <script
    type="module"
    src="https://unpkg.com/uni-radio-field/mjs/wc-uni-radio-field.js">        
  </script>
  ```

- Structure

  Put &lt;uni-radio-field /> into HTML document. It will have different functions and looks with attribute mutation.

  ```html
  <uni-radio-field>
    <input
      slot="radio"
      type="radio"
      value="my-value"
    />
  </uni-radio-field>
  ```

&lt;uni-radio-field /> dynamically adjusts its user interface and core functionality by strictly adhering to the attributes of the encapsulated input element. Developers can leverage these capabilities and observe the corresponding behavioral shifts by modifying standard attributes—such as `disabled`—directly on the input element.

```html
  <uni-radio-field>
    <input
      slot="radio"
      type="radio"
      value="my-value"
      disabled
    />
  </uni-radio-field>
```

## JavaScript Instantiation

&lt;uni-radio-field /> could also use JavaScript to create DOM element. Here comes some examples.

```html
<script type="module">
import { UniRadioField } from 'https://unpkg.com/uni-radio-field/mjs/wc-uni-radio-field.js';

const radioTemplate = document.querySelector('.my-radio-template');

// use DOM api
const nodeA = document.createElement('uni-radio-field');
nodeA.appendChild(radioTemplate.content.cloneNode(true));
document.body.appendChild(nodeA);

// new instance with Class
const nodeB = new UniRadioField();
nodeB.appendChild(radioTemplate.content.cloneNode(true));
document.body.appendChild(nodeB);
</script>
```

## Style Customization

Developers could apply styles to decorate &lt;uni-radio-field />'s looking.

```html
<style>
uni-radio-field {
  --uni-radio-field-border-color-normal: var(--ct_radio-button_main_focus-outline_default);
  --uni-radio-field-border-color-hover: var(--ct_radio-button_main_focus-outline_hover);
  --uni-radio-field-border-color-checked: var(--ct_radio-button_main_focus-outline_selected);
  --uni-radio-field-border-color-checked: var(--ct_radio-button_main_focus-outline_disabled);

  --uni-radio-field-background-color-normal: var(--ct_radio-button_main_container_default);
  --uni-radio-field-background-color-hover: var(--ct_radio-button_main_container_hover);
  --uni-radio-field-background-color-checked: var(--ct_radio-button_main_container_selected);
  --uni-radio-field-background-color-disabled: var(--ct_radio-button_main_container_disabled);

  --uni-radio-field-checkdot-color-normal: var(--ct_radio-button_main_unit_selected);
  --uni-radio-field-checkdot-color-disabled: var(--ct_radio-button_main_unit_disabled);
}
</style>
```

## Method
| Mathod Signature | Description |
| ----------- | ----------- |
| refresh() | Force a UI refresh on &lt;uni-radio-field />. |

## Reference
- [&lt;uni-radio-field /> demo](https://blog.lalacube.com/mei/webComponent_uni-radio-field.html)

