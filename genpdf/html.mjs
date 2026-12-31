/**
 * HTML generation functions
 */

import { escapeHtml, extractHeadingsFromMarkdown } from './utils.mjs';
import { markdownToHtml } from './converter-rehype.mjs';
import { getTemplateCSS, getEmbeddedScript } from './config.mjs';

/**
 * Decode HTML entities to plain text
 * @param {string} text - Text with HTML entities
 * @returns {string} Decoded text
 */
function decodeHtmlEntities(text) {
  const htmlEntities = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#039;': "'",
    '&#x26;': '&',
    '&#x3C;': '<',
    '&#x3E;': '>',
    '&#x22;': '"',
    '&#x27;': "'"
  };

  let decoded = text;
  for (const [entity, char] of Object.entries(htmlEntities)) {
    decoded = decoded.replace(new RegExp(entity, 'g'), char);
  }

  // Handle numeric entities &#123; and &#xABC;
  decoded = decoded.replace(/&#(\d+);/g, (match, dec) => {
    return String.fromCharCode(parseInt(dec, 10));
  });
  decoded = decoded.replace(/&#x([0-9A-Fa-f]+);/g, (match, hex) => {
    return String.fromCharCode(parseInt(hex, 16));
  });

  return decoded;
}

/**
 * Extract headings from generated HTML content
 * @param {string} htmlContent - HTML content to extract headings from
 * @param {number} maxDepth - Maximum heading depth for TOC (relative depth)
 * @returns {Array<Object>} Array of heading objects with id, text, and depth
 */
function extractHeadingsFromHtml(htmlContent, maxDepth = 3) {
  const headings = [];

  // Match all h1-h6 tags with or without id attributes
  // Pattern 1: with id attribute - <h1 id="...">text</h1>
  const hRegexWithId = /<h([1-6])\s+id="([^"]+)"[^>]*>([^<]*)<\/h\1>/g;
  // Pattern 2: without id - <h1>text</h1> (will generate id from text)
  const hRegexNoId = /<h([1-6])[^>]*>([^<]*)<\/h\1>/g;
  let match;

  // First, collect headings with explicit ids
  const processedIds = new Set();
  while ((match = hRegexWithId.exec(htmlContent)) !== null) {
    const htmlDepth = parseInt(match[1]);
    headings.push({
      depth: htmlDepth - 1,
      id: match[2],
      text: decodeHtmlEntities(match[3].trim())
    });
    processedIds.add(match[0]);
  }
  
  // Then collect headings without ids and generate ids for them
  const htmlRegexNoId = /<h([1-6])[^>]*id="[^"]*"[^>]*>([^<]*)<\/h\1>/g;
  const htmlRegexOnlyNo = /<h([1-6])(?![^>]*id=)[^>]*>([^<]*)<\/h\1>/g;
  
  while ((match = htmlRegexOnlyNo.exec(htmlContent)) !== null) {
    const htmlDepth = parseInt(match[1]);
    const text = decodeHtmlEntities(match[2].trim());

    // Generate ID from text
    const generatedId = text
      .toLowerCase()
      .replace(/[^\w\s\-가-힣\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u00C0-\u00FF\u0100-\u017F\u0400-\u04FF]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (generatedId) {
      headings.push({
        depth: htmlDepth - 1,
        id: generatedId,
        text: text
      });
    }
  }
  
  if (headings.length === 0) return [];
  
  // Filter by maxDepth (only include up to specified depth level)
  const effectiveMaxDepth = Math.min(maxDepth, 5); // h1-h6 = depth 0-5
  
  return headings.filter(h => h.depth <= effectiveMaxDepth);
}

/**
 * Generate table of contents HTML from extracted headings
 * @param {Array<Object>} headings - Array of heading objects with id, text, depth
 * @returns {string} TOC HTML
 */
function generateTocFromHeadings(headings) {
  if (headings.length === 0) return '';
  
  let html = '<div>\n';
  let currentDepth = 0;
  
  for (let i = 0; i < headings.length; i++) {
    const heading = headings[i];
    const nextHeading = i + 1 < headings.length ? headings[i + 1] : null;
    const nextDepth = nextHeading ? nextHeading.depth : 0;
    const item = `<li><a href="#${heading.id}">${escapeHtml(heading.text)}</a>`;
    
    // Open new levels if going deeper
    if (heading.depth > currentDepth) {
      for (let d = currentDepth; d < heading.depth; d++) {
        html += '<ul>\n';
      }
      currentDepth = heading.depth;
    }
    // Close levels if going shallower
    else if (heading.depth < currentDepth) {
      for (let d = heading.depth; d < currentDepth; d++) {
        html += '</li>\n</ul>\n';
      }
      html += '</li>\n';
      currentDepth = heading.depth;
    }
    // Same level - close previous item
    else if (i > 0) {
      html += '</li>\n';
    }
    
    // Add item
    html += item;
    
    // Look ahead to close if next is shallower or same
    if (!nextHeading || nextDepth <= heading.depth) {
      // Will be handled in next iteration or at end
    }
  }
  
  // Close all remaining open tags
  // while (currentDepth >= 0) {
  //   html += '</li>\n</div>\n';
  //   currentDepth--;
  // }
  
  return html;
}

/**
 * Generate table of contents HTML from generated content HTML
 * @param {string} contentHtml - Complete content HTML with all documents
 * @param {number} maxDepth - Maximum heading depth for TOC
 * @returns {string} TOC HTML
 */
export function generateTableOfContents(contentHtml, language, maxDepth = 3, rn = false, product) {
  const headings = extractHeadingsFromHtml(contentHtml, maxDepth);
  const tocContent = generateTocFromHeadings(headings);
  
  let tocTitle;
  switch (language) {
    case 'ko':
      tocTitle = '목차';
      break;
    case 'en':
      tocTitle = 'CONTENTS';
      break;
    case 'es':
      tocTitle = 'CONTENIDO';
      break;
    case 'fr':
      tocTitle = 'SOMMAIRE';
      break;
    case 'ja':
      tocTitle = '目次';
      break;
    default:
      tocTitle = '목차';
  }
  let tocSection = rn ? 'toc releasenotes' : 'toc';
  if (product) {
    tocSection += ` ${product}`;
  }
  return `<nav class="${tocSection}" id="toc">\n<h2>${tocTitle}</h2>\n${tocContent}</nav>\n`;
}

/**
 * Build complete HTML document
 * @param {Array<Object>} mdxFiles - Array of loaded MDX files
 * @param {string} title - Document title
 * @param {Object} options - Generation options (template, toc, maxDepth, language, product, translations, basePath)
 * @returns {Promise<string>} Complete HTML
 */
export async function buildHtmlDocument(mdxFiles, title, options = {}) {
  const {
    template = options.template || 'professional',
    toc = true,
    maxDepth = 3,
    language = 'ko',
    product = '',
    translations = {},
    basePath = '',
    rn = false,
    version = '',
    sidebar = ''
  } = options;

  const contentSections = [];
  for (const file of mdxFiles) {
    if (!file) continue;
    
    const docTitle = file.frontmatter.title || file.docId;
    // Use frontmatter.id if available, otherwise extract from docId
    const h1Id = file.frontmatter.id || file.docId.split('/').pop();
    // Pass depth information to markdown converter for heading level adjustment
    const docDepth = file.depth || 0;
    const content = await markdownToHtml(file.content, translations, product, basePath, h1Id, file.docId, language, docDepth);
    
    // Calculate heading level based on document depth in sidebar hierarchy
    // depth 0 = h1, depth 1 = h2, depth 2 = h3, etc.
    // Limit to h6 (maximum HTML heading level)
    const headingLevel = Math.min(1 + docDepth, 6);
    const headingTag = `h${headingLevel}`;
    
    let sectionClass = rn ? 'doc-section releasenotes' : 'doc-section';
    if (product === 'biostar_x') {
      sectionClass += ' biostar-x';
    } else if (sidebar === 'biostar_air') {
      sectionClass += ' biostar-air';
    } else if (sidebar === 'clueportal') {
      sectionClass += ' clueportal';
    }
    contentSections.push(`
    <section class="${sectionClass}" id="${file.headingId}">
      <${headingTag} id="${h1Id}">${escapeHtml(docTitle)}</${headingTag}>
      ${file.frontmatter.description ? `<p class="description">${escapeHtml(file.frontmatter.description)}</p>` : ''}
      <div class="doc-content">
        ${content}
      </div>
    </section>
    `);
  }

  const contentHtml = contentSections.filter(Boolean).join('\n');

  const css = getTemplateCSS(template);
  // Generate TOC after content HTML is created, from actual rendered headings
  const tocHtml = toc ? generateTableOfContents(contentHtml, language, maxDepth, rn, product) : '';
  
  let Jscript = '';

  if (template === 'embedded') {
    Jscript = getEmbeddedScript();
  }
  let copyright;
  switch (language) {
    case 'ko':
      copyright = 'Copyright © Suprema Inc. All rights reserved. | 주식회사 슈프리마 사업자 등록번호 431-87-00369';
      break;
    case 'en':
      copyright = 'Copyright © Suprema Inc. All rights reserved. | SUPREMA Co., Ltd. Business Registration Number 431-87-00369';
      break;
    case 'es':
      copyright = 'Copyright © Suprema Inc. Todos los derechos reservados. | SUPREMA Co., Ltd. Número de registro de empresa 431-87-00369';
      break;
    case 'fr':
      copyright = 'Copyright © Suprema Inc. Tous droits réservés. | SUPREMA Co., Ltd. Numéro d’immatriculation de l’entreprise 431-87-00369';
      break;
    case 'ja':
      copyright = 'Copyright © Suprema Inc. All rights reserved. | 株式会社Suprema 事業者登録番号 431-87-00369';
      break;
  }

  const html = `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<style>
${css}
</style>
</head>
<body>
  <div class="container">
    <header>
      <h1>${escapeHtml(title)}</h1>
      <p>Version: ${escapeHtml(version)} | Created: ${new Date().toLocaleDateString(language)}</p>
    </header>

    <div class="layout">
      ${tocHtml}
    </div>

    <main class="content">
      ${contentHtml}
    </main>
  </div>
  <footer>
    <p>${escapeHtml(copyright)}</p>
  </footer>
  <button class="back-to-top" id="backToTop" title="맨 위로">↑</button>
  ${template === 'embedded' ? `<script>${Jscript}</script>` : ''}
</body>
</html>`;

  return html;
}
