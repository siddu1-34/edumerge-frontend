import React from "react";

export interface Column<T> {
  header: string;
  accessor?: keyof T; // simple field
  key?: string; // nested field like "institution.name"
  render?: (row: T) => React.ReactNode;
}

interface Props<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
}

/**
 * Helper to get nested values (ex: "institution.name")
 */
const getValue = (obj: any, path: string) => {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
};

export default function DataTable<T extends { _id: string }>({
  columns,
  data,
  loading = false,
}: Props<T>) {
  return (
    <div className="table-responsive">

      <table className="table table-bordered table-hover align-middle">

        {/* HEADER */}
        <thead className="table-dark">
          <tr>
            {columns.map((col, i) => (
              <th key={i}>{col.header}</th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody>

          {/* LOADING */}
          {loading && (
            <tr>
              <td colSpan={columns.length} className="text-center">
                Loading...
              </td>
            </tr>
          )}

          {/* EMPTY */}
          {!loading && data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="text-center">
                No Data Found
              </td>
            </tr>
          )}

          {/* DATA */}
          {!loading &&
            data.map((row) => (
              <tr key={row._id}>
                {columns.map((col, i) => {
                  let value;

                  if (col.render) {
                    return <td key={i}>{col.render(row)}</td>;
                  }

                  if (col.key) {
                    value = getValue(row, col.key);
                  } else if (col.accessor) {
                    value = row[col.accessor];
                  }

                  return <td key={i}>{value ?? "-"}</td>;
                })}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}