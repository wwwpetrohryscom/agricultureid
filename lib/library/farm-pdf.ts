import pdf from 'pdfmake/build/pdfmake';
import fonts from 'pdfmake/build/vfs_fonts';
import type {
  Content,
  TableCell,
  TDocumentDefinitions,
} from 'pdfmake/interfaces';
import { num } from './accounts';
import type { Report, Cell } from './reports';

const ink = '#183c2b';
const display = (s: string) =>
  s
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replaceAll('₂', '2')
    .replaceAll('₅', '5')
    .replace(/(\S{12})(?=\S)/gu, '$1\u200B');
function value(v: Cell, header = false): TableCell {
  return {
    text: v === null ? '—' : typeof v === 'number' ? num(v) : display(v),
    alignment: typeof v === 'number' ? 'right' : 'left',
    bold: header,
    color: header ? '#ffffff' : ink,
    margin: [2, 2, 2, 2],
  };
}
export function farmPdf({ scope, date, sheets }: Report) {
  const content: Content[] = [
    {
      text: 'Farm report',
      fontSize: 25,
      bold: true,
      color: ink,
      margin: [0, 0, 0, 4],
    },
    {
      text: display(scope),
      fontSize: 13,
      color: '#487055',
      margin: [0, 0, 0, 10],
    },
  ];
  for (const sheet of sheets) {
    if (!sheet.rows.length) continue;
    const weights: number[] = sheet.columns.map((c) =>
      c === 'Details'
        ? 5
        : c === 'Notes'
          ? 3
          : [
                'Field',
                'Crop',
                'Entry',
                'Task',
                'Fertilizer',
                'Item',
                'Lot',
                'Method',
                'Profile',
                'Report',
              ].includes(c)
            ? 1.9
            : ['Year', 'Order', 'Unit'].includes(c)
              ? 0.8
              : 1.26,
    );
    const width = weights.reduce((a, b) => a + b);
    const widths = weights.map(
      (w) => ((750 - sheet.columns.length * 10) * w) / width,
    );
    content.push({
      fontSize: sheet.columns.length > 8 || sheet.title === 'About' ? 8 : 9,
      table: {
        headerRows: 2,
        keepWithHeaderRows: 1,
        widths,
        body: [
          // Keep the section name with the column labels, including on continuation pages.
          [
            {
              text: sheet.title,
              colSpan: sheet.columns.length,
              fontSize: 13,
              bold: true,
              color: ink,
              margin: [0, 5, 0, 2],
            },
            ...sheet.columns.slice(1).map(() => ''),
          ],
          sheet.columns.map((c) => value(c, true)),
          ...sheet.rows.map((row) =>
            row.map((v, i) =>
              value(
                sheet.columns[i] === 'Year' && typeof v === 'number'
                  ? String(v)
                  : v,
              ),
            ),
          ),
        ],
      },
      layout: {
        hLineWidth: () => 0,
        vLineWidth: () => 0,
        fillColor: (i: number) =>
          i === 0
            ? '#ffffff'
            : i === 1
              ? ink
              : i % 2 === 0
                ? '#edf4ed'
                : '#fafaf5',
      },
    });
  }
  const doc: TDocumentDefinitions = {
    pageOrientation: 'landscape',
    pageSize: 'A4',
    pageMargins: [40, 51, 40, 44],
    info: { title: 'AgricultureID farm report', author: 'AgricultureID' },
    header: {
      columns: [
        { text: 'AgricultureID', bold: true, color: ink, fontSize: 14 },
        { text: date, alignment: 'right', fontSize: 10 },
      ],
      margin: [40, 20, 40, 0],
    },
    footer: (page, count) => ({
      columns: [
        { text: 'Private farm records   ·   agricultureid.com' },
        { text: page + ' / ' + count, alignment: 'right' },
      ],
      color: '#526557',
      fontSize: 9,
      margin: [40, 14, 40, 0],
    }),
    content,
  };
  return new Promise<Blob>((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('Report timed out')), 45000);
    pdf.createPdf(doc, undefined, undefined, fonts).getBlob((blob) => {
      clearTimeout(timer);
      resolve(blob);
    });
  });
}
