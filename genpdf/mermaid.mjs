/**
 * Mermaid diagram support for PDF generation
 *
 * Prince does not run Mermaid, so ```mermaid code blocks are rendered to SVG
 * beforehand with the installed `mermaid` package in a headless Chrome/Edge.
 * Set CHROME_PATH to use a browser in a non-default location.
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';
import { pathToFileURL } from 'url';
import { visit } from 'unist-util-visit';
import { ROOT_DIR } from './config.mjs';
import { escapeHtml } from './utils.mjs';

const execFileAsync = promisify(execFile);

const MERMAID_SCRIPT = path.join(ROOT_DIR, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js');
const RENDER_TIMEOUT_MS = 60000;
const MAX_HEIGHT_PX = 830; // about 220mm, keeps a tall diagram within one A4 page

// Same fonts as default.css. An SVG image does not inherit the web fonts of the
// document, so the font is loaded both when measuring text and inside the SVG.
const FONTS = { ko: 'Noto Sans KR', ja: 'Noto Sans JP', en: 'Noto Sans', es: 'Noto Sans' };

/**
 * Find an installed Chromium-based browser
 * @returns {string|undefined} Path to the executable
 */
function findBrowser() {
  const windowsApps = [
    'Google/Chrome/Application/chrome.exe',
    'Microsoft/Edge/Application/msedge.exe'
  ];
  const windowsRoots = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA];

  return [
    process.env.CHROME_PATH,
    ...windowsApps.flatMap(app => windowsRoots.filter(Boolean).map(root => path.join(root, app))),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium'
  ].find(candidate => candidate && fs.existsSync(candidate));
}

/**
 * Script executed in the browser: render every diagram and leave the results
 * in the DOM as base64 JSON, which is read back through --dump-dom
 */
async function renderInBrowser(codes, font, fontUrl) {
  const results = [];
  const fontFamily = `'${font}', sans-serif`;
  // Offline: continue with an installed font
  await document.fonts.load(`16px '${font}'`, codes.join('')).catch(() => {});
  mermaid.initialize({
    startOnLoad: false,
    // SVG <text> instead of <foreignObject>, which Prince cannot render
    htmlLabels: false,
    flowchart: { htmlLabels: false },
    fontFamily,
    themeVariables: { fontFamily }
  });

  // Prince ignores orient="auto-start-reverse" and draws those arrowheads
  // unrotated. "auto" is equivalent at the end of a line; at the start of a
  // line a copy of the marker turned by 180 degrees is used instead.
  const fixMarkers = (element) => {
    for (const marker of element.querySelectorAll('marker[orient="auto-start-reverse"]')) {
      marker.setAttribute('orient', 'auto');
      const users = [...element.querySelectorAll('[marker-start]')]
        .filter(user => user.getAttribute('marker-start').includes(`#${marker.id})`));
      if (users.length === 0) continue;

      const reversed = marker.cloneNode(false);
      reversed.id = `${marker.id}-reversed`;
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const refX = marker.getAttribute('refX') || 0;
      const refY = marker.getAttribute('refY') || 0;
      group.setAttribute('transform', `rotate(180 ${refX} ${refY})`);
      group.append(...[...marker.childNodes].map(child => child.cloneNode(true)));
      reversed.append(group);
      marker.after(reversed);
      users.forEach(user => user.setAttribute('marker-start', `url(#${reversed.id})`));
    }
  };

  for (let i = 0; i < codes.length; i++) {
    try {
      const { svg } = await mermaid.render(`mermaid-${i}`, codes[i]);
      const holder = document.createElement('div');
      holder.innerHTML = svg;
      const element = holder.querySelector('svg');
      const { width, height } = element.viewBox.baseVal;
      element.setAttribute('width', width);
      element.setAttribute('height', height);
      fixMarkers(element);
      const fontStyle = document.createElementNS('http://www.w3.org/2000/svg', 'style');
      fontStyle.textContent = `@import url('${fontUrl}');`;
      element.prepend(fontStyle);
      results.push({ svg: new XMLSerializer().serializeToString(element), width, height });
    } catch (error) {
      results.push({ error: error.message });
    }
  }
  const bytes = new TextEncoder().encode(JSON.stringify(results));
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  document.body.innerHTML = `<pre id="result">${btoa(binary)}</pre>`;
}

/**
 * Render Mermaid diagrams to SVG
 * @param {string[]} codes - Mermaid definitions
 * @param {string} language - Language code (ko, en, es, ja)
 * @returns {Promise<Array<{svg?: string, width?: number, height?: number, error?: string}>>}
 */
export async function renderMermaid(codes, language = 'ko') {
  const browser = findBrowser();
  if (!browser) throw new Error('Chrome or Edge not found. Set CHROME_PATH to the browser executable');
  if (!fs.existsSync(MERMAID_SCRIPT)) throw new Error(`${MERMAID_SCRIPT} not found`);

  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'genpdf-mermaid-'));
  try {
    // Escape '<' so that diagram text cannot close the script element
    const font = FONTS[language] || FONTS.ko;
    const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replaceAll(' ', '+')}:wght@100..900&display=swap`;
    const args = [codes, font, fontUrl]
      .map(arg => JSON.stringify(arg).replace(/</g, '\\u003c'))
      .join(', ');
    const page = path.join(workDir, 'index.html');
    fs.writeFileSync(page, `<!DOCTYPE html>
<html lang="${language}">
<head><meta charset="UTF-8"><link rel="stylesheet" href="${escapeHtml(fontUrl)}"><script src="${pathToFileURL(MERMAID_SCRIPT)}"></script></head>
<body><script>(${renderInBrowser})(${args});</script></body>
</html>`, 'utf8');

    const { stdout } = await execFileAsync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--disable-extensions',
      `--user-data-dir=${path.join(workDir, 'profile')}`,
      '--virtual-time-budget=30000',
      '--dump-dom',
      pathToFileURL(page).href
    ], { timeout: RENDER_TIMEOUT_MS, maxBuffer: 64 * 1024 * 1024, windowsHide: true });

    const result = stdout.match(/<pre id="result">([^<]*)<\/pre>/);
    if (!result) throw new Error('The browser returned no rendering result');
    return JSON.parse(Buffer.from(result[1], 'base64').toString('utf8'));
  } finally {
    try {
      fs.rmSync(workDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch (error) {
      console.warn(`⚠️  Mermaid: temporary folder not removed - ${workDir}`);
    }
  }
}

/**
 * Create a remark plugin that replaces ```mermaid code blocks with SVG images.
 * A diagram that cannot be rendered stays a code block and a warning is shown.
 * @param {string} docPath - Document path (for warnings)
 * @param {string} language - Language code
 * @param {string} brPlaceholder - Marker markdownToHtml() substituted for <br/>
 */
export function remarkProcessMermaid(docPath = '', language = 'ko', brPlaceholder = '') {
  return async (tree) => {
    const targets = [];
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'mermaid' || !parent) return;
      if (brPlaceholder) node.value = node.value.replaceAll(brPlaceholder, '<br/>');
      targets.push({ node, index, parent });
    });
    if (targets.length === 0) return;

    let results;
    try {
      results = await renderMermaid(targets.map(({ node }) => node.value), language);
    } catch (error) {
      console.warn(`⚠️  Mermaid: rendering failed in ${docPath} - ${error.message}`);
      return;
    }

    let rendered = 0;
    targets.forEach(({ node, index, parent }, i) => {
      const { svg, width, height, error } = results[i];
      if (error) {
        console.warn(`⚠️  Mermaid: diagram ${i + 1} in ${docPath} - ${error}`);
        return;
      }
      // An image keeps the diagram's own styles and ids apart from the document
      const src = `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;
      const alt = node.value.match(/^\s*accTitle\s*:\s*(.+)$/m)?.[1].trim() || 'Diagram';
      // Natural size, reduced if it would be taller than a page
      const displayWidth = Math.round(Math.min(width, MAX_HEIGHT_PX * width / height));
      parent.children[index] = {
        type: 'html',
        value: `<div class="mermaid-diagram"><img class="none" src="${src}" alt="${escapeHtml(alt)}" style="width: ${displayWidth}px"></div>`
      };
      rendered++;
    });
    console.log(`✓ Rendered ${rendered} Mermaid diagram(s) in ${docPath}`);
  };
}
