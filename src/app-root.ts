import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * The main app component.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
@customElement("app-root")
export class AppRoot extends LitElement {
  render() {
    return html`app-root works!`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "app-root": AppRoot;
  }
}
