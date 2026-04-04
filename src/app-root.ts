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
  override createRenderRoot() {
    return this;
  }

  render() {
    return html`
    <h1>Welcome to Lit!</h1>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "app-root": AppRoot;
  }
}
