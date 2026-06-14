"use client";
import { useMemo, useState } from "react";
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import { ChevronDown, ChevronUp } from "lucide-react";

const columnHelper = createColumnHelper();

export default function InstitutesTable({ data = [], onRowClick }) {
  const [sorting, setSorting] = useState([]);

  const columns = useMemo(
    () => [
      columnHelper.accessor("name", {
        header: () => <span className="font-[Rubik]">Institute Name</span>,
        cell: (info) => (
          <span className="font-[Rubik] font-medium text-[#4A0E10]">
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor("city", {
        header: () => <span className="font-[Rubik]">City</span>,
        cell: (info) => (
          <span className="font-[Open_Sans]">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor("type", {
        header: () => <span className="font-[Rubik]">Type</span>,
        cell: (info) => (
          <span className="font-[Open_Sans]">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor("programs", {
        header: () => <span className="font-[Rubik]">Programs Offered</span>,
        cell: (info) => (
          <div className="flex flex-wrap gap-1">
            {info.getValue().map((p) => (
              <span
                key={p}
                className="text-xs px-2 py-0.5 rounded-full bg-[#88181C]/10 text-[#88181C] font-[Rubik]"
              >
                {p}
              </span>
            ))}
          </div>
        ),
      }),
      columnHelper.accessor("contact", {
        header: () => <span className="font-[Rubik]">Contact</span>,
        cell: ({ getValue }) => {
          const c = getValue();
          return (
            <div className="text-xs leading-5 font-[Open_Sans]">
              <div className="text-[#4A0E10]">{c.phone}</div>
              <div className="text-[#A55155]">{c.email}</div>
            </div>
          );
        },
      }),
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: { sorting: [{ id: "name", desc: false }] },
  });

  // Pagination (simple client-side)
  const [page, setPage] = useState(0);
  const pageSize = 6;
  const pageCount = Math.ceil(data.length / pageSize);
  const rows = table
    .getRowModel()
    .rows.slice(page * pageSize, (page + 1) * pageSize);

  const sortIcon = (col) => {
    const s = sorting.find((x) => x.id === col.id);
    return s ? (
      s.desc ? (
        <ChevronDown className="w-4 h-4" />
      ) : (
        <ChevronUp className="w-4 h-4" />
      )
    ) : null;
  };

  return (
    <div className="rounded-2xl border border-[#88181C]/15 bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-[#4A0E10] text-white">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={
                      ["name", "city"].includes(header.column.id)
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                    className={`px-4 py-3 text-left text-xs sm:text-sm font-semibold ${
                      ["name", "city"].includes(header.column.id)
                        ? "cursor-pointer select-none"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                      {["name", "city"].includes(header.column.id) &&
                        sortIcon(header.column)}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-[#A55155] font-[Rubik]"
                >
                  No institutes match your filters.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick(row.original)}
                className="border-b border-[#88181C]/10 hover:bg-[#88181C]/5 transition cursor-pointer"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 align-top text-sm">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 bg-white">
        <div className="text-xs font-[Open_Sans] text-[#4A0E10]/70">
          Page {page + 1} of {Math.max(pageCount, 1)}
        </div>
        <div className="flex gap-2">
          <button
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="px-3 py-1.5 rounded border text-sm font-[Rubik] disabled:opacity-40 border-[#88181C]/30 text-[#88181C] hover:bg-[#88181C]/5"
          >
            Prev
          </button>
          <button
            disabled={page + 1 >= pageCount}
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            className="px-3 py-1.5 rounded border text-sm font-[Rubik] disabled:opacity-40 border-[#88181C]/30 text-[#88181C] hover:bg-[#88181C]/5"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
