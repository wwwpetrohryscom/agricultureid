export function download(name: string, text: string) {
  const href = URL.createObjectURL(
    new Blob(['\uFEFF', text], { type: 'text/csv;charset=utf-8' }),
  );
  const a = document.createElement('a');
  a.href = href;
  a.download = name + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}
