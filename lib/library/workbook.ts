import { zipSync, strToU8 } from 'fflate';
import type { Report, Cell } from './reports';

const ns = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const documentRel =
  'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const packageRel =
  'http://schemas.openxmlformats.org/package/2006/relationships';
const xml = (s: string) =>
  strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + s);
const safe = (v: string) =>
  v
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
    .replace(/_x([0-9a-f]{4})_/gi, '_x005F_x$1_')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const col = (i: number) => String.fromCharCode(65 + i);
function cell(value: Cell, i: number, row: number) {
  const pos = col(i) + row;
  if (value === null) return '<c r="' + pos + '"/>';
  if (typeof value === 'number')
    return (
      '<c r="' +
      pos +
      '" s="' +
      (Number.isInteger(value) ? 2 : 3) +
      '"><v>' +
      value +
      '</v></c>'
    );
  // All user labels are explicitly typed as text, even when they start with "=".
  return (
    '<c r="' +
    pos +
    '" t="inlineStr" s="' +
    (row === 1 ? 1 : 4) +
    '"><is><t xml:space="preserve">' +
    safe(value) +
    '</t></is></c>'
  );
}
export function workbook(report: Report) {
  const files: Record<string, Uint8Array> = {};
  const sheets = report.sheets;
  const parts = (path: string, type: string) =>
    '<Override PartName="/xl/' +
    path +
    '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.' +
    type +
    '+xml"/>';
  const rel = (id: string, kind: string, target: string) =>
    '<Relationship Id="' +
    id +
    '" Type="' +
    documentRel +
    '/' +
    kind +
    '" Target="' +
    target +
    '"/>';
  files['[Content_Types].xml'] = xml(
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
      parts('workbook', 'sheet.main') +
      parts('styles', 'styles') +
      sheets
        .map((_, i) => parts('worksheets/sheet' + (i + 1), 'worksheet'))
        .join('') +
      '</Types>',
  );
  files['_rels/.rels'] = xml(
    '<Relationships xmlns="' +
      packageRel +
      '">' +
      rel('rId1', 'officeDocument', 'xl/workbook.xml') +
      '</Relationships>',
  );
  files['xl/workbook.xml'] = xml(
    '<workbook xmlns="' +
      ns +
      '" xmlns:r="' +
      documentRel +
      '"><sheets>' +
      sheets
        .map(
          (s, i) =>
            '<sheet name="' +
            safe(s.title) +
            '" sheetId="' +
            (i + 1) +
            '" r:id="rId' +
            (i + 1) +
            '"/>',
        )
        .join('') +
      '</sheets></workbook>',
  );
  files['xl/_rels/workbook.xml.rels'] = xml(
    '<Relationships xmlns="' +
      packageRel +
      '">' +
      rel('styles', 'styles', 'styles.xml') +
      sheets
        .map((_, i) =>
          rel(
            'rId' + (i + 1),
            'worksheet',
            'worksheets/sheet' + (i + 1) + '.xml',
          ),
        )
        .join('') +
      '</Relationships>',
  );
  files['xl/styles.xml'] = xml(
    '<styleSheet xmlns="' +
      ns +
      '">' +
      '<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00##"/></numFmts>' +
      '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>' +
      '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF194531"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf></cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
  );
  sheets.forEach(({ columns, rows }, i) => {
    const range = 'A1:' + col(columns.length - 1) + (rows.length + 1);
    const widths = columns.map((c, j) =>
      Math.max(
        14,
        c.length + 4,
        Math.min(
          c === 'Details' ? 80 : 38,
          rows.reduce((n, r) => Math.max(n, String(r[j] ?? '').length + 2), 0),
        ),
      ),
    );
    const data = [columns, ...rows]
      .map(
        (r, y) =>
          '<row r="' +
          (y + 1) +
          '"' +
          (y ? '' : ' ht="24" customHeight="1"') +
          '>' +
          r.map((v, x) => cell(v, x, y + 1)).join('') +
          '</row>',
      )
      .join('');
    files['xl/worksheets/sheet' + (i + 1) + '.xml'] = xml(
      '<worksheet xmlns="' +
        ns +
        '"><dimension ref="' +
        range +
        '"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' +
        widths
          .map(
            (w, x) =>
              '<col min="' +
              (x + 1) +
              '" max="' +
              (x + 1) +
              '" width="' +
              w +
              '" customWidth="1"/>',
          )
          .join('') +
        '</cols><sheetData>' +
        data +
        '</sheetData>' +
        (rows.length ? '<autoFilter ref="' + range + '"/>' : '') +
        '</worksheet>',
    );
  });
  return new Blob([new Uint8Array(zipSync(files, { level: 5 }))], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}
