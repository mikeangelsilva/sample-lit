import { LitElement, html } from "lit";
import { customElement, state } from "lit/decorators.js";
import type { EnchantedDataGridColDef } from "@hcl-software/enchanted-web-components/types/enchanted-data-grid";
import type { EnchantedDataGridContextType } from "@hcl-software/enchanted-web-components/components/atomic-component/contexts/enchanted-data-grid-context";
import "@hcl-software/enchanted-web-components/components/atomic-component/enchanted-data-grid-generic";
import "@hcl-software/enchanted-web-components/components/atomic-component/enchanted-table-pagination";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

const ALL_USERS: User[] = [
  {
    id: "1",
    name: "Alice Martin",
    email: "alice@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "2",
    name: "Bob Chen",
    email: "bob@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    id: "3",
    name: "Carol Davis",
    email: "carol@example.com",
    role: "Viewer",
    status: "Inactive",
  },
  {
    id: "4",
    name: "David Kim",
    email: "david@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    id: "5",
    name: "Eva Rossi",
    email: "eva@example.com",
    role: "Viewer",
    status: "Active",
  },
  {
    id: "6",
    name: "Frank Müller",
    email: "frank@example.com",
    role: "Viewer",
    status: "Inactive",
  },
  {
    id: "7",
    name: "Grace Nguyen",
    email: "grace@example.com",
    role: "Editor",
    status: "Active",
  },
  {
    id: "8",
    name: "Henry Patel",
    email: "henry@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "9",
    name: "Isabel Torres",
    email: "isabel@example.com",
    role: "Viewer",
    status: "Active",
  },
  {
    id: "10",
    name: "James Wilson",
    email: "james@example.com",
    role: "Editor",
    status: "Inactive",
  },
  {
    id: "11",
    name: "Karen Lee",
    email: "karen@example.com",
    role: "Viewer",
    status: "Active",
  },
  {
    id: "12",
    name: "Leo Fernandez",
    email: "leo@example.com",
    role: "Admin",
    status: "Active",
  },
];

const COLUMNS: EnchantedDataGridColDef[] = [
  { field: "name", headerName: "Name", sortEnable: true },
  { field: "email", headerName: "Email" },
  { field: "role", headerName: "Role", sortEnable: true },
  { field: "status", headerName: "Status", sortEnable: true },
];

const PAGE_SIZE = 5;
const ROW_OPTIONS = ["5", "10", "25"];

/**
 * A data table component that lists users with sorting and pagination.
 *
 * @csspart table-wrapper - The container wrapping the data grid and pagination.
 */
@customElement("user-table")
export class UserTable extends LitElement {
  override createRenderRoot() {
    return this;
  }

  @state() private _currentPage = 1;
  @state() private _rowSize = PAGE_SIZE;
  @state() private _sortField = "";
  @state() private _sortDirection: "asc" | "desc" = "asc";

  private get _sortedUsers(): User[] {
    if (!this._sortField) return ALL_USERS;
    return [...ALL_USERS].sort((a, b) => {
      const aVal = a[this._sortField as keyof User];
      const bVal = b[this._sortField as keyof User];
      const cmp = aVal.localeCompare(bVal);
      return this._sortDirection === "asc" ? cmp : -cmp;
    });
  }

  private get _gridData(): EnchantedDataGridContextType {
    const sorted = this._sortedUsers;
    const start = (this._currentPage - 1) * this._rowSize;
    return {
      searchItems: sorted.slice(start, start + this._rowSize),
      total: ALL_USERS.length,
      page: this._currentPage,
      pageSize: this._rowSize,
      sortAttribute: this._sortField,
      sortDirection: this._sortDirection,
    };
  }

  private _handleGridChange(
    e: CustomEvent<{ value: { field: string; sort: string } }>,
  ) {
    const { field, sort } = e.detail.value;
    this._sortField = field;
    this._sortDirection = sort as "asc" | "desc";
    this._currentPage = 1;
  }

  private _handlePaginationChange(
    e: CustomEvent<{ value: string; type: string }>,
  ) {
    const { value, type } = e.detail;
    if (type === "paginationPage") {
      this._currentPage = Number(value);
    } else if (type === "paginationRows") {
      this._rowSize = Number(value);
      this._currentPage = 1;
    }
  }

  render() {
    return html`
      <h2>Users</h2>
      <div class="table-wrapper" part="table-wrapper">
        <enchanted-data-grid-generic
          .columns=${COLUMNS}
          .data=${this._gridData}
          @change=${this._handleGridChange}
        ></enchanted-data-grid-generic>
        <enchanted-table-pagination
          .currentPage=${this._currentPage}
          .totalCount=${ALL_USERS.length}
          .rowSize=${this._rowSize}
          .options=${ROW_OPTIONS}
          @change=${this._handlePaginationChange}
        ></enchanted-table-pagination>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "user-table": UserTable;
  }
}
