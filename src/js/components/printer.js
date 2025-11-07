export function printReceipt(items, total) {
  const win = window.open('', '', 'width=300,height=600');
  win.document.write(`
    <pre style="font-family: monospace; font-size: 10pt;">
KAMPALA SUPERMARKET
--------------------------------
${items.map(i => `${i.name.padEnd(20)} ${i.qty}x${i.price}`).join('\n')}
--------------------------------
TOTAL: UGX ${total.toLocaleString()}
Thank you!
    </pre>
  `);
  win.document.close();
  win.print();
  win.close();
}