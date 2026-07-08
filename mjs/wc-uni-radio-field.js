import { _wcl } from 'https://unpkg.com/uni-input-field/mjs/common-lib.js';
import { _wccss } from 'https://unpkg.com/uni-input-field/mjs/common-css.js';
import {
  colorPalette as _uniColorPalette
} from 'https://unpkg.com/uni-input-field/mjs/uni-css.js';

const defaults = {};
const booleanAttrs = [];
const objectAttrs = [];
const custumEvents = {};

const template = document.createElement('template');
template.innerHTML = `
<style>
${_wccss}
${_uniColorPalette}

:host{position:relative;inline-size:fit-content;display:block;}

:host([hidden]) {
  display: none;
}

.main {
  --border-color-normal: var(--uni-radio-field-border-color-normal, var(--ct_radio-button_main_focus-outline_default));
  --border-color-hover: var(--uni-radio-field-border-color-hover, var(--ct_radio-button_main_focus-outline_hover));
  --border-color-checked: var(--uni-radio-field-border-color-checked, var(--ct_radio-button_main_focus-outline_selected));
  --border-color-disabled: var(--uni-radio-field-border-color-checked, var(--ct_radio-button_main_focus-outline_disabled));
  --border-color: var(--border-color-normal);

  --background-color-normal: var(--uni-radio-field-background-color-normal, var(--ct_radio-button_main_container_default));
  --background-color-hover: var(--uni-radio-field-background-color-hover, var(--ct_radio-button_main_container_hover));
  --background-color-checked: var(--uni-radio-field-background-color-checked, var(--ct_radio-button_main_container_selected));
  --background-color-disabled: var(--uni-radio-field-background-color-disabled, var(--ct_radio-button_main_container_disabled));
  --background-color: var(--background-color-normal);

  --checkdot-color-normal: var(--uni-radio-field-checkdot-color-normal, var(--ct_radio-button_main_unit_selected));
  --checkdot-color-disabled: var(--uni-radio-field-checkdot-color-disabled, var(--ct_radio-button_main_unit_disabled));
  --checkdot-color: var(--checkdot-color-normal);

  --checkdot-scale-normal: .001;
  --checkdot-scale-active: 1;
  --checkdot-scale: var(--checkdot-scale-normal);

  --size: 16px;

  inline-size: fit-content;

  .main__label {
    position: relative;
    inline-size: var(--size);
    aspect-ratio: 1/1;
  }
  
  /* radio */
  ::slotted(input[type=radio]) {
    inline-size: var(--size);
    aspect-ratio: 1/1;
    border: 1px solid var(--border-color);
    border-radius: var(--size);
    background-color: var(--background-color);
    transition: border-color .15s ease, background-color .15s ease;
    will-change: border-color, background-color;
    display: grid;
    place-content: center;
  }

  ::slotted(input[type=radio]:checked) {
    --border-color: var(--border-color-checked);
    --background-color: var(--background-color-checked);
    --checkdot-scale: var(--checkdot-scale-active);
  }

  ::slotted(input[type=radio]:disabled) {
    --border-color: var(--border-color-disabled);
    --background-color: var(--background-color-disabled);
    --checkdot-color: var(--checkdot-color-disabled);
  }
}
</style>

<div class="main" ontouchstart="">
  <div class="main__label">
    <slot name="radio"></slot>
  </div>
</div>
`;

/* style injection */
const styleInjection = `
uni-radio-field input[type=radio] {
  outline: 0 none;
  resize: none;
  appearance: none;
  box-shadow: none;

  &:not(&:disabled):focus-visible {
    --border-color: var(--border-color-hover);
  }

  @media (hover: hover) {
    &:not(&:disabled):hover {
      --border-color: var(--border-color-hover);
    }
  }

  &::after {
    content: '';
    inline-size: 8px;
    block-size: 8px;
    border-radius: 8px;
    background-color: var(--checkdot-color);
    display: block;
    transition: scale .15s ease;
    scale: var(--checkdot-scale);
  }
}

[inert] uni-radio-field input[type=radio] {
  --border-color: var(--border-color-disabled);
  --background-color: var(--background-color-disabled);
  --checkdot-color: var(--checkdot-color-disabled);
}
`;

const INJECT_KEY = Symbol.for('uni.radio.field.ui.injected');
const uiInit = () => {
  if (window[INJECT_KEY]) {
    return;
  }

  const sheet = new CSSStyleSheet();
  sheet.replaceSync(styleInjection);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  window[INJECT_KEY] = true;
};
uiInit();

export class UniRadioField extends HTMLElement {
  #data;
  #nodes;
  #config;

  constructor(config) {
    super();

    // template
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    // data
    this.#data = {
      controller: '',
    };

    // nodes
    this.#nodes = {};

    // config
    this.#config = {
      ...defaults,
      ...config // new UniRadioField(config)
    };
  }

  async connectedCallback() {
    const { config, error } = await _wcl.getWCConfig(this);

    if (error) {
      console.warn(`${_wcl.classToTagName(this.constructor.name)}: ${error}`);
      this.remove();
      return;
    } else {
      this.#config = {
        ...this.#config,
        ...config
      };
    }

    // upgradeProperty
    Object.keys(defaults).forEach((key) => this.#upgradeProperty(key));
  }

  disconnectedCallback() {
    this.#data.controller.abort?.();
  }

  /*
  #format(attrName, oldValue, newValue) {
    const hasValue = newValue !== null;

    if (!hasValue) {
      if (booleanAttrs.includes(attrName)) {
        this.#config[attrName] = false;
      } else {
        this.#config[attrName] = defaults[attrName];
      }
    } else {
      switch (attrName) {
        case 'round':
          this.#config[attrName] = true;
          break;
      }
    }
  }

  attributeChangedCallback(attrName, oldValue, newValue) {
    if (!UniRadioField.observedAttributes.includes(attrName)) {
      return;
    }

    this.#format(attrName, oldValue, newValue);
  }
  */

  static get observedAttributes() {
    return Object.keys(defaults); // UniRadioField.observedAttributes
  }

  static get supportedEvents() {
    return Object.keys(custumEvents).map(
      (key) => {
        return custumEvents[key];
      }
    );
  }

  #upgradeProperty(prop) {
    let value;

    if (UniRadioField.observedAttributes.includes(prop)) {
      if (Object.prototype.hasOwnProperty.call(this, prop)) {
        value = this[prop];
        delete this[prop];
      } else {
        if (booleanAttrs.includes(prop)) {
          value = (this.hasAttribute(prop) || this.#config[prop]) ? true : false;
        } else if (objectAttrs.includes(prop)) {
          value = this.hasAttribute(prop) ? this.getAttribute(prop) : JSON.stringify(this.#config[prop]);
        } else {
          value = this.hasAttribute(prop) ? this.getAttribute(prop) : this.#config[prop];
        }
      }

      this[prop] = value;
    }
  }

  refresh() {
    this.hidden = true;
    this.offsetHeight;
    this.hidden = false;
  }
}

// define web component
const S = _wcl.supports();
const T = _wcl.classToTagName('UniRadioField');
if (S.customElements && S.shadowDOM && S.template && !window.customElements.get(T)) {
  window.customElements.define(_wcl.classToTagName('UniRadioField'), UniRadioField);
}