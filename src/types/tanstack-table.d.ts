import "@tanstack/react-table";

/**
 * Module augmentation for TanStack Table's `ColumnMeta`.
 *
 * Lets column definitions carry extra, strongly-typed metadata used by our
 * DataTable (e.g. the human-readable label shown in the column visibility menu
 * and a right-alignment hint for numeric columns).
 */
declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Human-readable label for the column visibility menu / a11y. */
    label?: string;
    /** Alignment hint for cell/header content. */
    align?: "left" | "center" | "right";
    /** Mark as a numeric column (enables tabular-nums styling by convention). */
    numeric?: boolean;
  }
}
