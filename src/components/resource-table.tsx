import type { ReactNode } from "react"

export type ResourceColumn<T> = {
  key: keyof T
  label: string
  render?: (value: T[keyof T], row: T) => ReactNode
}

export function ResourceTable<T extends Record<string, string>>({ columns, rows }: { columns: ResourceColumn<T>[]; rows: T[] }) {
  return (
    <div className="resource-table-wrap">
      <table className="resource-table">
        <thead><tr>{columns.map((column) => <th key={String(column.key)}>{column.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${String(row[columns[0].key])}-${index}`}>
              {columns.map((column) => <td key={String(column.key)}>{column.render ? column.render(row[column.key], row) : row[column.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
