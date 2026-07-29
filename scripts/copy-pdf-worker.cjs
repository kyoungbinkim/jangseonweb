const { copyFileSync } = require('fs');
const path = require('path');

const workerSource = require.resolve('pdfjs-dist/build/pdf.worker.mjs');
const workerTarget = path.join(__dirname, '..', 'public', 'pdf.worker.mjs');

copyFileSync(workerSource, workerTarget);
