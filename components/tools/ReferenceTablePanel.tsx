import type { ReferenceTable } from '@/lib/tools/reference-tables';

export function ReferenceTablePanel({
  table,
  onLoad,
}: {
  table: ReferenceTable;
  onLoad?: (values: Record<string, string>) => void;
}) {
  return (
    <section aria-labelledby="reference-table" className="mt-8 max-w-3xl">
      <h2
        id="reference-table"
        className="scroll-mt-24 font-serif text-xl font-bold text-forest-950 sm:text-2xl"
      >
        {table.title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-ink-700">{table.scope}</p>
      <div className="mt-4 overflow-x-auto rounded-card border border-ink-200">
        <table className="w-full border-collapse text-right text-sm tabular-nums">
          <caption className="sr-only">{table.title}</caption>
          <thead className="bg-forest-900 text-white">
            <tr>
              {table.columns.map((c) => (
                <th
                  key={c}
                  scope="col"
                  className="px-2 py-3 font-medium first:text-left sm:px-4"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr
                key={row.label}
                className="border-t border-ink-100 text-ink-800 even:bg-olive-50/60"
              >
                <th
                  scope="row"
                  className="px-2 text-left font-semibold sm:px-4"
                >
                  {onLoad ? (
                    <button
                      type="button"
                      className="min-h-11 text-left text-forest-800 underline underline-offset-4 hover:text-forest-950"
                      aria-label={
                        'Load ' +
                        table.columns[0] +
                        ' ' +
                        row.label +
                        ' in calculator'
                      }
                      onClick={() => onLoad(row.inputs)}
                    >
                      {row.label}
                    </button>
                  ) : (
                    row.label
                  )}
                </th>
                {row.values.map((val, i) => (
                  <td key={table.columns[i + 1]} className="h-11 px-2 sm:px-4">
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {onLoad && (
        <p className="mt-2 text-xs leading-5 text-ink-600">
          Select a value in the first column to replace the calculator inputs
          with that example.
        </p>
      )}
      <p className="mt-3 text-sm leading-6 text-ink-700">{table.insight}</p>
    </section>
  );
}
