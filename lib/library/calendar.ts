import type { Field, Job } from './planner';

function text(s: string) {
  return s
    .replace(/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f]/g, ' ')
    .replace(/([\\;,])/g, '\\$1')
    .replace(/\r\n?|\n/g, '\\n');
}
// RFC 5545 §3.1 counts UTF-8 bytes, including the continuation space.
const encoder = new TextEncoder();
function fold(line: string) {
  let chunk = '',
    bytes = 0,
    result = '';
  for (const ch of line) {
    const length = encoder.encode(ch).length;
    if (bytes + length > 75) {
      result += chunk + '\r\n ';
      chunk = '';
      bytes = 1;
    }
    chunk += ch;
    bytes += length;
  }
  return result + chunk;
}
export function calendarFile(
  tasks: Job[],
  fields: Field[],
  includeNames: boolean,
  now = new Date(),
) {
  const stamp = now.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const names = new Map(fields.map((f) => [f.id, f.name]));
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AgricultureID//My Farm Calendar//EN',
    'CALSCALE:GREGORIAN',
  ];
  for (const job of tasks) {
    const name = includeNames ? names.get(job.field) : '';
    const next = new Date(job.day + 'T00:00:00Z');
    next.setUTCDate(next.getUTCDate() + 1);
    lines.push(
      'BEGIN:VEVENT',
      'UID:' + job.id + '@agricultureid.com',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + job.day.replaceAll('-', ''),
    );
    if (next.getUTCFullYear() <= 9999)
      lines.push(
        'DTEND;VALUE=DATE:' +
          next.toISOString().slice(0, 10).replaceAll('-', ''),
      );
    lines.push(
      'SUMMARY:' +
        text(
          (job.done ? 'Done · ' : '') + job.label + (name ? ' · ' + name : ''),
        ),
      'CATEGORIES:' + job.kind,
      'CLASS:PRIVATE',
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}
export function downloadFile(name: string, content: string, mime: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: mime + ';charset=utf-8' }),
  );
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  try {
    a.click();
  } finally {
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}
