"use client";

import { ReactNode, useMemo, useState } from "react";
import clsx from "clsx";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  PaginationState,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";

interface DataTableProps<TData, TValue> {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  emptyState?: ReactNode;
  pageSizeOptions?: number[];
  initialPageSize?: number;
  enablePagination?: boolean;
  containerClassName?: string;
  tableClassName?: string;
  headRowClassName?: string;
  headCellClassName?: string;
  bodyRowClassName?: string;
  bodyCellClassName?: string;
  paginationClassName?: string;
}

const defaultPageSizes = [5, 10, 20];

export default function DataTable<TData, TValue>({
  data,
  columns,
  emptyState,
  pageSizeOptions = defaultPageSizes,
  initialPageSize,
  enablePagination = true,
  containerClassName = "",
  tableClassName = "",
  headRowClassName = "",
  headCellClassName = "",
  bodyRowClassName = "",
  bodyCellClassName = "",
  paginationClassName = "",
}: DataTableProps<TData, TValue>) {
  const resolvedInitialSize =
    initialPageSize || pageSizeOptions[0] || defaultPageSizes[0];
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: resolvedInitialSize,
  });

  const table = useReactTable({
    data,
    columns,
    state: { sorting, pagination },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    autoResetPageIndex: false,
  });

  const totalRows = data.length;
  const currentRows = table.getRowModel().rows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const showingFrom = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const showingTo = Math.min(pageIndex * pageSize + currentRows, totalRows);
  const showEmptyState = totalRows === 0;
  const showPagination =
    enablePagination && totalRows > 0 && table.getPageCount() > 1;

  const resolvedPageSizeOptions = useMemo(() => {
    if (pageSizeOptions.includes(pageSize)) return pageSizeOptions;
    return [...pageSizeOptions, pageSize].sort((a, b) => a - b);
  }, [pageSizeOptions, pageSize]);

  return (
    <div
      className={clsx(
        "bg-white dark:bg-dark-800 rounded-xl border border-dark-200 dark:border-dark-700 shadow-sm transition-colors duration-200",
        containerClassName
      )}
    >
      <div className="overflow-x-auto">
        <table
          className={clsx(
            "min-w-full text-sm text-left text-dark-900 dark:text-dark-50",
            tableClassName
          )}
        >
          <thead className="bg-dark-50 dark:bg-dark-700">
            {table.getHeaderGroups().map((group) => (
              <tr
                key={group.id}
                className={clsx("text-xs uppercase", headRowClassName)}
              >
                {group.headers.map((header) => (
                  <th
                    key={header.id}
                    className={clsx(
                      "px-4 py-3 font-semibold tracking-wide text-dark-600 dark:text-dark-400 cursor-pointer select-none transition-colors",
                      headCellClassName
                    )}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-2">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {{
                        asc: "▲",
                        desc: "▼",
                      }[header.column.getIsSorted() as string] ?? ""}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={clsx(
                  "border-b border-dark-200 dark:border-dark-600 last:border-0 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors duration-150",
                  bodyRowClassName
                )}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={clsx("px-4 py-3", bodyCellClassName)}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showEmptyState && (
        <div className="text-center py-12 text-dark-500 dark:text-dark-400">
          {emptyState || (
            <p className="text-sm font-medium">No records available yet</p>
          )}
        </div>
      )}

      {showPagination && (
        <div
          className={clsx(
            "flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-3 border-t border-dark-200 dark:border-dark-600 bg-dark-50 dark:bg-dark-700 text-sm text-dark-600 dark:text-dark-400 transition-colors duration-200",
            paginationClassName
          )}
        >
          <div className="flex items-center gap-3">
            <span>
              Showing{" "}
              <strong className="text-dark-900 dark:text-dark-50">
                {showingFrom}-{showingTo}
              </strong>{" "}
              of{" "}
              <strong className="text-dark-900 dark:text-dark-50">
                {totalRows}
              </strong>
            </span>

            {resolvedPageSizeOptions.length > 0 && (
              <select
                className="border border-dark-300 dark:border-dark-600 rounded-md px-2 py-1 bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 text-xs transition-colors"
                value={pageSize}
                onChange={(e) =>
                  setPagination((prev) => ({
                    ...prev,
                    pageSize: Number(e.target.value),
                    pageIndex: 0,
                  }))
                }
              >
                {resolvedPageSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    Show {size}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="px-3 py-1.5 border border-dark-300 dark:border-dark-600 rounded-md bg-white dark:bg-dark-800 text-dark-700 dark:text-dark-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-dark-100 dark:hover:bg-dark-600 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="px-3 py-1.5 border border-dark-300 dark:border-dark-600 rounded-md bg-white dark:bg-dark-800 text-dark-700 dark:text-dark-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-dark-100 dark:hover:bg-dark-600 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


