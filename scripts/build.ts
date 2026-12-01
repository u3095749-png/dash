import fs from 'fs';
import path from 'path';

process.env.NODE_ENV = 'production';

const [{ createElement }, { renderToString }, { build, createServer }] = await Promise.all([
  import('react'),
  import('react-dom/server'),
  import('vite')
]);

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true }
});

let renderedApp: string;

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  renderedApp = renderToString(createElement(App));
} finally {
  await server.close();
}

function compressPrerenderedHtml(html: string): string {
  // Compress whitespace between tags in pre-rendered output
  return html.replace(/>\s+</g, '><');
}

const prerenderPlugin: import('vite').Plugin = {
  name: 'chronos-prerendered-home',
  transformIndexHtml(html) {
    const rootPlaceholder = '<div id="root"><!--chronos-prerender--></div>';

    if (!html.includes(rootPlaceholder)) {
      throw new Error('Chronos prerender root placeholder is missing from index.html.');
    }

    const compressedApp = compressPrerenderedHtml(renderedApp);

    return html.replace(
      rootPlaceholder,
      `<div id="root" data-ssr="true">${compressedApp}</div>`
    );
  }
};

await build({ plugins: [prerenderPlugin] });

// POST-BUILD OPTIMIZATION: Inline Critical CSS to eliminate render-blocking stylesheet
const distDir = path.resolve(process.cwd(), 'dist');
const htmlPath = path.join(distDir, 'index.html');

if (fs.existsSync(htmlPath)) {
  let html = fs.readFileSync(htmlPath, 'utf8');

  // Match the generated CSS link
  const cssMatch = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (cssMatch) {
    const cssRelPath = cssMatch[1].replace(/^\//, '');
    const cssFullPath = path.join(distDir, cssRelPath);
    if (fs.existsSync(cssFullPath)) {
      const cssContent = fs.readFileSync(cssFullPath, 'utf8');
      // Inline the CSS into a style tag in <head>
      html = html.replace(cssMatch[0], `<style>${cssContent}</style>`);
      fs.writeFileSync(htmlPath, html, 'utf8');
      console.log(`✓ Critical CSS (${(cssContent.length / 1024).toFixed(1)} kB) inlined directly into dist/index.html to eliminate render blocking.`);
    }
  }
}
