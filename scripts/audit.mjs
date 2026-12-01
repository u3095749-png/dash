import { preview } from 'vite';
import { spawn } from 'child_process';
import fs from 'fs';

async function runAudit() {
  console.log('Starting Vite preview server in-process...');
  const server = await preview({
    preview: {
      port: 0,
      host: '127.0.0.1'
    }
  });

  const url = server.resolvedUrls.local[0] || 'http://127.0.0.1:4173/';
  console.log(`Preview server ready at ${url}`);

  try {
    const lighthouseBin = '"C:\\Users\\PC 05\\AppData\\Local\\npm-cache\\_npx\\0f94ee7615faf582\\node_modules\\.bin\\lighthouse.cmd"';
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

    console.log('Running Lighthouse mobile audit...');
    const lhArgs = [
      url,
      '--port=9222',
      '--output=html',
      '--output=json',
      '--output-path=./lighthouse-production-mobile',
      '--form-factor=mobile',
      '--screenEmulation.mobile=true',
      '--throttling-method=simulate',
      '--chrome-flags=--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage',
      '--quiet'
    ];

    const env = { ...process.env, CHROME_PATH: chromePath };

    await new Promise((resolve, reject) => {
      const lh = spawn(lighthouseBin, lhArgs, { env, stdio: 'inherit', shell: true });
      lh.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`Lighthouse exited with code ${code}`));
      });
    });

    const reportJsonPath = './lighthouse-production-mobile.report.json';
    if (fs.existsSync(reportJsonPath)) {
      const report = JSON.parse(fs.readFileSync(reportJsonPath, 'utf8'));
      console.log('\n================ LIGHTHOUSE SCORES ================');
      for (const [key, cat] of Object.entries(report.categories)) {
        console.log(`${cat.title}: ${Math.round(cat.score * 100)} / 100`);
      }
      console.log('\n================ CORE WEB VITALS ================');
      const v = report.audits;
      console.log(`FCP:  ${v['first-contentful-paint']?.displayValue} (score: ${v['first-contentful-paint']?.score})`);
      console.log(`LCP:  ${v['largest-contentful-paint']?.displayValue} (score: ${v['largest-contentful-paint']?.score})`);
      console.log(`TBT:  ${v['total-blocking-time']?.displayValue} (score: ${v['total-blocking-time']?.score})`);
      console.log(`CLS:  ${v['cumulative-layout-shift']?.displayValue} (score: ${v['cumulative-layout-shift']?.score})`);
      console.log(`Speed Index: ${v['speed-index']?.displayValue} (score: ${v['speed-index']?.score})`);
      console.log('===================================================\n');

      if (fs.existsSync('./lighthouse-production-mobile.report.html')) {
        fs.copyFileSync('./lighthouse-production-mobile.report.html', './lighthouse-production-mobile.html');
      }
    }
  } finally {
    console.log('Closing preview server...');
    server.httpServer.close();
  }
}

runAudit().catch(err => {
  console.error(err);
  process.exit(1);
});
