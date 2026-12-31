#!/usr/bin/env node

/**
 * Advanced MDX to HTML Converter with Docusaurus Components Support
 * Converts multiple MDX files from sidebar.js structure into a single HTML file
 * 
 * Features:
 * - Parse and handle Docusaurus MDX components
 * - Generate table of contents
 * - Support for code blocks with syntax highlighting
 * - Responsive HTML design
 * 
 * Usage: node index.mjs [options]
 * Example: node index.mjs --sidebar bsxplugins --output output.html --template professional
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { program } from 'commander';
import { loadTranslations, isSdkMode, ROOT_DIR } from './config.mjs';
import { extractHeadingsFromMarkdown } from './utils.mjs';
import { loadMdxFile, extractDocIds, extractDocIdsWithDepth, extractReleaseNoteIds, extractReleaseNoteIdsWithDepth } from './loader.mjs';
import { buildHtmlDocument } from './html.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Command line options
program
  .name('mdx-to-html-advanced')
  .description('Convert multiple MDX files to a single HTML document')
  .option('-s, --sidebar <key>', 'Sidebar configuration key', 'bsxplugins')
  .option('-o, --output <file>', 'Output HTML file', 'output.html')
  .option('-t, --template <type>', 'Template type: simple, professional, documentation', 'professional', 'embedded')
  .option('-p, --product <products>', 'Product filter (comma-separated)', '')
  .option('-l, --language <lang>', 'Language for i18n (ko, en, es, fr, ja)', 'ko')
  .option('--toc', 'Generate table of contents', true)
  .option('--no-toc', 'Do not generate table of contents')
  .option('--max-depth <number>', 'Maximum heading depth for TOC', '3')
  .option('--rn', 'Extract release notes only', false)
  .option('-v, --version <version>', 'Version for release notes (e.g., 1.0.0)', '')
  .parse(process.argv);

const options = program.opts();

/**
 * Main function
 */
async function main() {
  try {
    console.log('🚀 MDX to HTML Advanced Converter');
    console.log('==================================\n');

    const sidebarKey = options.sidebar;
    const outputFile = options.output;
    const templateType = options.template;

    console.log(`> Sidebar key: ${sidebarKey}`);
    console.log(`> Output file: ${outputFile}`);
    console.log(`> Template: ${templateType}`);
    console.log(`> Language: ${options.language}`);
    if (options.product) {
      console.log(`> Product filter: ${options.product}`);
    }
    console.log('');

    // Load sidebarsDeveloper.js when SDK=true (set in generatepdf.bat), otherwise sidebars.js
    const sidebarsFile = isSdkMode() ? 'sidebarsDeveloper.js' : 'sidebars.js';
    const sidebarsPath = path.join(ROOT_DIR, sidebarsFile);
    console.log(`> Sidebar file: ${sidebarsFile}`);

    if (!fs.existsSync(sidebarsPath)) {
      console.error(`❌ ${sidebarsFile} not found`);
      process.exit(1);
    }

    const sidebarsModule = await import(`file://${sidebarsPath}`);
    const createSidebarsFn = sidebarsModule.default;
    const sidebars = typeof createSidebarsFn === 'function'
      ? createSidebarsFn(process.env.CONTEXT === 'preview')
      : createSidebarsFn;

    if (!sidebars[sidebarKey]) {
      console.error(`❌ Sidebar key '${sidebarKey}' not found`);
      console.error(`📋 Available keys: ${Object.keys(sidebars).join(', ')}`);
      process.exit(1);
    }

    // Load translations
    const translations = loadTranslations(options.language);
    console.log(`📚 Translations loaded for language: ${options.language}`);
    if (options.rn) {
      console.log(`📋 Mode: Release Notes only`);
    }
    console.log('');

    // Extract doc IDs based on --rn flag
    let docIdsWithDepth;
    if (options.rn) {
      docIdsWithDepth = extractReleaseNoteIdsWithDepth(sidebars[sidebarKey]);
      delete docIdsWithDepth[0]; // Remove the first item if it's not a doc ID (e.g., a category)
      console.log(`📄 Found ${docIdsWithDepth.length} release note documents in sidebar\n`);
    } else {
      docIdsWithDepth = extractDocIdsWithDepth(sidebars[sidebarKey]);
      delete docIdsWithDepth[0]; // Remove the first item if it's not a doc ID (e.g., a category)
      console.log(`📄 Found ${docIdsWithDepth.length} documents in sidebar\n`);
    }

    // Load all MDX files with depth information
    const mdxFiles = docIdsWithDepth
      .map(item => {
        const docId = typeof item === 'string' ? item : item.docId;
        const depth = typeof item === 'object' ? item.depth : 0;
        const file = loadMdxFile(docId, options.language, options.rn);
        if (file) {
          // Skip full AST parsing to avoid MDX syntax errors
          // Just extract basic heading information from raw markdown
          file.headings = extractHeadingsFromMarkdown(file.content);
          file.depth = depth; // Add depth information to file object
        }
        return file;
      })
      .filter(file => file !== null);

    if (mdxFiles.length === 0) {
      console.error('❌ No documents loaded');
      process.exit(1);
    }

    console.log(`✅ Successfully loaded ${mdxFiles.length} documents\n`);

    // Build HTML document
    // Get the top-level label from sidebar configuration
    let topLevelLabel = sidebarKey;
    if (Array.isArray(sidebars[sidebarKey]) && sidebars[sidebarKey].length > 0) {
      const firstItem = sidebars[sidebarKey][0];
      if (firstItem.label) {
        topLevelLabel = firstItem.label;
      }
    }
    
    const title = `${topLevelLabel}`;
    const htmlContent = await buildHtmlDocument(mdxFiles, title, {
      template: templateType,
      toc: options.toc,
      maxDepth: parseInt(options.maxDepth, 10),
      language: options.language,
      product: options.product,
      translations,
      basePath: ROOT_DIR,
      rn: options.rn,
      version: options.version,
      sidebar: options.sidebar
    });

    // Write output file
    const outputPath = path.join(ROOT_DIR, outputFile);
    fs.writeFileSync(outputPath, htmlContent, 'utf8');
    
    const fileSize = fs.statSync(outputPath).size;
    console.log(`✅ HTML file created successfully`);
    console.log(`📊 File path: ${outputPath}`);
    console.log(`📈 File size: ${(fileSize / 1024).toFixed(2)} KB`);
    console.log(`\n✨ Conversion complete!`);

  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

main();
