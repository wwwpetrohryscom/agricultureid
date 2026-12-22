import {
  comparisonCsv,
  tonnes,
  type ProductionComparison,
} from '@/lib/markets/production-comparison';

export function ProductionComparisonPanel({
  data,
}: {
  data: ProductionComparison;
}) {
  const { a, b, crop } = data;
  return (
    <section aria-labelledby="production-comparison" className="mt-6 max-w-3xl">
      <h2
        id="production-comparison"
        className="scroll-mt-24 font-serif text-xl font-bold text-forest-950 sm:text-2xl"
      >
        {data.question}
      </h2>
      <p className="mt-2 leading-7 text-ink-800">{data.answer}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[
          [a, data.changeA],
          [b, data.changeB],
        ].map(([label, change]) => (
          <div
            key={label}
            className="rounded-card border border-olive-200 bg-olive-50/60 p-3 sm:p-4"
          >
            <p className="text-sm font-medium text-ink-700">{label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-forest-900">
              {change}
            </p>
            <p className="text-xs text-ink-700">2024 vs 2023</p>
          </div>
        ))}
      </div>
      <div
        className="mt-4 overflow-x-auto max-[374px]:-mx-2"
        role="region"
        aria-label="Annual production comparison"
        tabIndex={0}
      >
        <table className="w-full border-collapse text-right text-xs tabular-nums max-[359px]:text-[11px] sm:text-sm">
          <caption className="mb-2 text-left font-medium text-ink-700">
            FAOSTAT · Observed {crop} production in tonnes per calendar year
          </caption>
          <thead className="bg-forest-900 text-white">
            <tr>
              {['Year', a, b, 'Gap (t)'].map((label) => (
                <th
                  key={label}
                  scope="col"
                  className="px-1 py-2 font-medium first:text-left max-[359px]:px-0.5 sm:px-4"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row) => (
              <tr
                key={row.year}
                className="border-b border-ink-100 text-ink-800 last:font-semibold even:bg-olive-50/60"
              >
                <th
                  scope="row"
                  className="px-1 py-2 text-left max-[359px]:px-0.5 sm:px-4"
                >
                  {row.year}
                </th>
                {[row.a, row.b, row.gap].map((n, i) => (
                  <td
                    key={i}
                    className="whitespace-nowrap px-1 py-3 max-[359px]:px-0.5 sm:px-4"
                  >
                    {tonnes(n)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink-700">
        The gap equals {a} minus {b}.{' '}
        {data.rows.some((row) => row.gap < 0) && (
          <>A negative gap means {b} produced more. </>
        )}
        Each percentage compares that country’s 2024 total with its own 2023
        total. AgricultureID calculated both measures using FAOSTAT calendar
        years. USDA marketing years can span two calendar years.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-forest-800">
        <a
          className="rounded-card bg-forest-900 px-4 py-3 font-medium text-white hover:bg-forest-800"
          download={crop.replaceAll(' ', '-') + '-production-2020-2024.csv'}
          href={
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent(comparisonCsv(data))
          }
        >
          Download five years (CSV)
        </a>
        <a className="underline underline-offset-2" href={data.source}>
          FAO · FAOSTAT QCL · {data.release}
        </a>
        <a className="underline underline-offset-2" href={data.licenseUrl}>
          {data.license}
        </a>
      </div>
    </section>
  );
}
