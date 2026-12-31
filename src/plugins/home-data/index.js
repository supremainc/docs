/**
 * home-data 플러그인
 *
 * 빌드할 때 홈 화면에 필요한 데이터를 만들어 페이지에 넘깁니다.
 *  1. 새 소식: 업데이트 내역(changelog) 최신 파일에서 항목을 자동으로 뽑습니다.
 *  2. 자주 찾는 문서: src/data/popular-docs.json의 문서 경로로 각 언어의 문서 제목을 찾습니다.
 *
 * 페이지에서는 usePluginData('home-data')로 읽습니다.
 */
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const NEWS_COUNT = 4;
const RELEASE_HEADING = /릴리스 노트|release notes?|notas de (la )?versi|リリースノート/i;
// "장치 업데이트"처럼 제품 이름이 아닌 소제목
const UPDATE_HEADING = /업데이트$|updates?$|^actualizaciones|アップデート$|更新$|^mises? à jour/i;

function readIfExists(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return null;
  }
}

/**
 * 파일 이름(2026-11-changelog.md)에서 월과 연도 글자를 만듭니다.
 * 브라우저마다 월 줄임말이 달라 화면이 어긋날 수 있어, 빌드할 때 한 번만 만듭니다.
 */
function monthLabels(file, locale) {
  const [, y, m] = path.basename(file).match(/^(\d{4})-(\d{2})/);
  const month = Number(m);
  if (locale === 'ko') return { ym: `${y}-${m}`, month: `${month}월`, year: `${y}년` };
  if (locale === 'ja') return { ym: `${y}-${m}`, month: `${month}月`, year: `${y}年` };
  const name = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
    .format(new Date(Date.UTC(Number(y), month - 1, 1)))
    .replace('.', '');
  return { ym: `${y}-${m}`, month: name.charAt(0).toUpperCase() + name.slice(1), year: y };
}

/** 업데이트 내역 파일 목록 (최신순). 현재 언어 파일이 없으면 한국어 파일을 씁니다. */
function listChangelogFiles(siteDir, locale) {
  const koDir = path.join(siteDir, 'changelog');
  const locDir = path.join(siteDir, 'i18n', locale, 'docusaurus-plugin-content-blog');
  return fs
    .readdirSync(koDir)
    .filter((f) => /^\d{4}-\d{2}.*-changelog\.mdx?$/.test(f))
    .sort()
    .reverse()
    .map((f) => {
      const localized = locale !== 'ko' ? path.join(locDir, f) : null;
      return localized && fs.existsSync(localized) ? localized : path.join(koDir, f);
    });
}

async function parseNews(siteDir, locale) {
  const { fromMarkdown } = await import('mdast-util-from-markdown');
  const { toString } = await import('mdast-util-to-string');

  const news = [];
  const seenProducts = new Set();

  for (const file of listChangelogFiles(siteDir, locale)) {
    if (news.length >= NEWS_COUNT) break;
    const { data, content } = matter(fs.readFileSync(file, 'utf8'));
    // MDX 주석({/*truncate*/})은 일반 마크다운 파서가 모르므로 지웁니다.
    const tree = fromMarkdown(content.replace(/\{\/\*[\s\S]*?\*\/\}/g, ''));
    const postSlug = data.slug || path.basename(file).replace(/\.mdx?$/, '');
    let h3 = '';

    const addEntry = (product, item) => {
      if (news.length >= NEWS_COUNT || !product || seenProducts.has(product)) return;
      seenProducts.add(product);
      news.push({ ...monthLabels(file, locale), post: `/changelog/${postSlug}`, product, ...item });
    };

    const handleListItem = (li, product) => {
      const para = li.children.find((c) => c.type === 'paragraph');
      if (!para || !para.children.length) return;
      const first = para.children[0];

      if (first.type === 'link') {
        const linkText = toString(first).trim();
        const summary = toString({ type: 'paragraph', children: para.children.slice(1) })
          .replace(/^\s*[:：]\s*/, '')
          .trim();
        if (RELEASE_HEADING.test(h3)) {
          addEntry(linkText, { title: summary || linkText, href: first.url });
        } else {
          // "* [ViOnyx 웹 서버](…)" 아래에 하위 목록이 있으면 링크 글자가 제품 이름입니다.
          const nested = !summary && UPDATE_HEADING.test(product) && li.children.find((c) => c.type === 'list');
          if (nested) nested.children.forEach((child) => handleListItem(child, linkText));
          else addEntry(product, { title: linkText, summary, href: first.url });
        }
        return;
      }

      // "* **CoreStation 20**" 아래에 하위 목록이 있는 형식
      if (first.type === 'strong') {
        const nested = li.children.find((c) => c.type === 'list');
        if (nested) nested.children.forEach((child) => handleListItem(child, toString(first).trim()));
      }
    };

    for (const node of tree.children) {
      if (node.type === 'heading' && node.depth === 3) h3 = toString(node).trim();
      if (node.type === 'heading' && node.depth === 2) h3 = '';
      if (node.type === 'list' && h3) node.children.forEach((li) => handleListItem(li, h3));
    }
  }
  return news;
}

/** 문서 경로 → 문서 파일의 frontmatter 제목 */
function findDocTitle(siteDir, locale, docPath) {
  const rel = docPath.replace(/^\/+|\/+$/g, '');
  const roots = [];
  if (locale !== 'ko') roots.push(path.join(siteDir, 'i18n', locale, 'docusaurus-plugin-content-docs', 'current'));
  roots.push(path.join(siteDir, 'docs'));
  for (const root of roots) {
    for (const candidate of [`${rel}.mdx`, `${rel}.md`, `${rel}/index.mdx`, `${rel}/index.md`]) {
      const raw = readIfExists(path.join(root, candidate));
      if (raw) {
        const { data } = matter(raw);
        if (data.title) return String(data.title);
      }
    }
  }
  return null;
}

function loadPopular(siteDir, locale) {
  const raw = readIfExists(path.join(siteDir, 'src', 'data', 'popular-docs.json'));
  if (!raw) return [];
  const { items = [] } = JSON.parse(raw);
  return items
    .map((item) => {
      const override = typeof item.title === 'object' ? item.title[locale] || item.title.ko : item.title;
      const title = override || findDocTitle(siteDir, locale, item.path);
      if (!title) {
        console.warn(`[home-data] 자주 찾는 문서: '${item.path}' 문서를 찾지 못해 목록에서 뺍니다.`);
        return null;
      }
      return { title, path: item.path, product: item.product || '', type: item.type || '' };
    })
    .filter(Boolean);
}

module.exports = function homeDataPlugin(context) {
  const { siteDir, i18n } = context;
  return {
    name: 'home-data',
    getPathsToWatch() {
      return [path.join(siteDir, 'changelog', '*.md*'), path.join(siteDir, 'src', 'data', 'popular-docs.json')];
    },
    async loadContent() {
      const locale = i18n.currentLocale;
      let news = [];
      try {
        news = await parseNews(siteDir, locale);
      } catch (e) {
        console.warn('[home-data] 새 소식을 만들지 못했습니다:', e.message);
      }
      return { news, popular: loadPopular(siteDir, locale) };
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
};
