import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";
import "./user-table";
import "@hcl-software/enchanted-web-components/components/atomic-component/enchanted-button";
import "./user-table";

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
      <enchanted-button
        @click=${() => alert("Add User clicked!")}
        style="margin-bottom: 16px;"
        variant="contained"
        buttontext="Primary Action"
      >
      </enchanted-button>
      <user-table></user-table>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "app-root": AppRoot;
  }
}
