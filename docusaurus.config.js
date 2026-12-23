// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';
import {getLocalizedConfigValue} from './utils/localization.js';
import remarkCjkFriendly from "remark-cjk-friendly/parseOnly";
import remarkCjkFriendlyGfmStrikethrough from "remark-cjk-friendly-gfm-strikethrough/parseOnly";
const {rehypeExtendedTable} = require("rehype-extended-table");
const remarkCmd = require('./src/plugins/remark-cmd/remark-cmd');
const remarkImageSize = require('./src/plugins/remark-image-size/remark-image-size');
const svgrCmdTemplate = require('./src/plugins/remark-cmd/svgrCmdTemplate');
const mergeDateVcs = require('./utils/mergeDateVcs');
const remarkCjkFriendlyPlugins = [remarkCjkFriendly, remarkCjkFriendlyGfmStrikethrough];

const isDev = process.env.NODE_ENV === 'development';
const isPreview = process.env.CONTEXT === 'preview';
const locale = process.env.DOCUSAURUS_CURRENT_LOCALE; // 현재 로케일
const siteBaseUrl = !isPreview ? '/' : '/docs/';
const __DOCUSAURUS_MERMAID_LAYOUT_ELK_ENABLED__ = false;

// 로케일별로 필요한 웹 폰트만 불러온다 (렌더링 차단 및 CSS 크기 감소 목적).
// 가변 폰트는 굵기를 개별 값(400;500;...)이 아닌 범위(100..900)로 지정해야 @font-face 선언이 한 벌만 생성된다.
const localeFontFamily = {
  ko: 'Noto+Sans+KR:wght@100..900',
  ja: 'Noto+Sans+JP:wght@100..900',
  en: 'Noto+Sans:wght@100..900',
  es: 'Noto+Sans:wght@100..900',
  fr: 'Noto+Sans:wght@100..900',
};
const googleFontsUrl =
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&family=Noto+Sans+Coptic&family=' +
  (localeFontFamily[locale] || localeFontFamily.ko) +
  '&display=swap';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: getLocalizedConfigValue('title'),
  tagline: getLocalizedConfigValue('tagline'),
  favicon: '/website_favicon.png',
  // Set the production url of your site here
  url: !isPreview ? 'https://docs.supremainc.com' : 'https://supremainc.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: siteBaseUrl,
  noIndex: !isPreview ? false : true,
  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      useCssCascadeLayers: false,
    },
    faster: true,
    // 최종 수정일을 빌드 브랜치에 병합된 날짜로 표시 (utils/mergeDateVcs.js)
    experimental_vcs: mergeDateVcs
  },
  organizationName: 'Suprema.inc', // Usually your GitHub org/user name.
  projectName: 'suprema.docs', // Usually your repo name.
  trailingSlash: false,
  customFields: {
    context: process.env.CONTEXT || 'production',
    // Ask AI 챗봇(src/components/AskAi)의 답변 서버.
    askAi: {
      // 'algolia': Algolia Agent Studio, 'solis': SOLIS 서버(복구되면 다시 'solis'로 바꾼다)
      provider: 'solis',
      solis: {
        baseUrl: 'https://solis-test.supremainc.com',
        clientCode: 'f3ceb17da3b1351aacfa02bb214a7afc',
      },
      // main/preview 모두 같은 에이전트(main 앱의 SPDocs 인덱스)를 쓴다.
      // apiKey는 search 권한만 있는 키다. 브라우저에 노출되므로 Agent Studio의 허용 도메인과 rate limit으로 보호한다.
      algolia: {
        appId: 'G6Y3H2PNC3',
        apiKey: '92bd6ee7b06d5a3ec46d8056d39e710a',
        agentId: '4bf0c5fe-bed9-4355-a3f2-ef665bf86c5d',
        indexName: 'SPDocs',
      },
    },
  },
  clientModules: [
    require.resolve('./src/clientModules/cookieConsentScrollFix.js'),
  ],
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'log',
  onDuplicateRoutes: 'warn',
  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en', 'es', 'fr', 'ja'],
    localeConfigs: {
      ko: {
        label: '한국어',
        direction: 'ltr',
        htmlLang: 'ko-KR',
      },
      es: {
        // 언어별 단독 빌드(--locale es)에서도 /es/ 경로를 유지하도록 명시한다.
        baseUrl: `${siteBaseUrl}es/`,
        label: 'Español',
        direction: 'ltr',
        htmlLang: 'es-419',
      },
      fr: {
        // 언어별 단독 빌드(--locale es)에서도 /fr/ 경로를 유지하도록 명시한다.
        baseUrl: `${siteBaseUrl}fr/`,
        label: 'Français',
        direction: 'ltr',
        htmlLang: 'fr-FR',
      },
      en: {
        // 언어별 단독 빌드(--locale en)에서도 /en/ 경로를 유지하도록 명시한다.
        baseUrl: `${siteBaseUrl}en/`,
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
      ja: {
        // 언어별 단독 빌드(--locale ja)에서도 /ja/ 경로를 유지하도록 명시한다.
        baseUrl: `${siteBaseUrl}ja/`,
        label: '日本語',
        direction: 'ltr',
        htmlLang: 'ja-JP',
      },
    }
  },
  headTags: [
    // Google Fonts: 미리 연결한 뒤 렌더링을 막지 않도록 비동기로 적용
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    },
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: googleFontsUrl,
        media: 'print',
        onload: "this.media='all'",
      },
    },
    {
      tagName: 'noscript',
      attributes: {},
      innerHTML: `<link rel="stylesheet" href="${googleFontsUrl}">`,
    },
    ...(!isPreview ? [
      // <meta name="algolia-site-verification"  content="07FFA029DF50324E" />
      {
        tagName: 'meta',
        attributes: {
          name: 'algolia-site-verification',
          content: '07FFA029DF50324E',
        }
      },
      {
        tagName: 'meta',
        attributes: {
          name: 'naver-site-verification',
          content: '7394a406acc1ba6e18604d3990e23dc407b64bd4',
        }
      }
    ] : [])
  ],
  themes: [
    '@saucelabs/theme-github-codeblock',
    '@docusaurus/theme-mermaid'
  ],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/supremainc/docs/tree/main/',
          routeBasePath: '/',
          exclude: [
            'common/**.{md,mdx}',
            '_unused/**.{md,mdx}',
            '**/_*.{md,mdx}',
            ...(!isPreview ? [
            'device/xpass_2a/**.{md,mdx}',
          ] : []),
          ],
          remarkPlugins: [
            [remarkCmd, { locale: locale || 'ko' }],
            [remarkImageSize, { locale: locale || 'ko' }],
            remarkCjkFriendlyPlugins
          ],
          rehypePlugins: [ rehypeExtendedTable ],
          showLastUpdateTime: true,
        },
        pages: {
          exclude: [
            '_backup/**.{js,jsx,ts,tsx,md,mdx}',
            'cover/**.{js,jsx,ts,tsx,md,mdx}',
            'back/**.{js,jsx,ts,tsx,md,mdx}',
            ...(!isDev && !isPreview ? ['cmds/**.{js,jsx,ts,tsx,md,mdx}'] : [])
          ]
        },
        blog: {
          path: 'changelog',
          editLocalizedFiles: false,
          blogTitle: getLocalizedConfigValue('changelog'),
          blogDescription: 'Suprema product change logs',
          routeBasePath: 'changelog',
          showReadingTime: false,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'All Changelogs',
          remarkPlugins: [
            remarkCjkFriendlyPlugins,
          ]
        },
        theme: {
          customCss: './src/css/custom.scss',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'always',
          priority: 0.5,
          ignorePatterns: [
            '/tags/**',
            'back/**',
            'cover/**',
            'products/**'
          ]
        },
        svgr: {
          svgrConfig: {
            /* SVGR config */
            role: 'img',
            titleProp: true,
            template: svgrCmdTemplate,
          },
        },
      }),
    ]
  ],
  plugins: [
    [
      "docusaurus-plugin-copy-page-button",
      {
        injectButton: false,
        generateMarkdownRoutes: false,
      },
    ],
    [ '@docusaurus/plugin-content-docs', {
      id: 'developer',
      path: 'developer',
      routeBasePath: 'developer',
      remarkPlugins: [
        [remarkCmd, { locale: locale || 'ko' }],
        [remarkImageSize, { locale: locale || 'ko' }],
      ],
      rehypePlugins: [ rehypeExtendedTable ],
      sidebarPath: './sidebarsDeveloper.js',
    }],
    [ '@docusaurus/plugin-client-redirects', {
      redirects: [
        {
          to: '/device/vionyx_webserver',
          from: '/docs/device/vionyx_webserver',
        },
        {
          to: '/platform/clue/add-device',
          from: '/platform/clue/allocate-device-to-place',
        },
        {
          to: '/platform/biostar_air/add-secondary-device-to-reader',
          from: '/platform/biostar_air/use-xp2-primary-device',
        }
      ]
    } ],
    // MSAL 인증 플러그인은 프로덕션 환경에서만 활성화
    ...(!isDev && isPreview ? [['./src/plugins/msal-auth', {}]] : []),
    [ 'docusaurus-plugin-sass', {} ],
    [ 'docusaurus-plugin-image-zoom', {}],
    // 쿠키 동의 배너: GA4(gtag)에 대한 동의를 받기 위한 용도이므로 gtag와 동일하게 프로덕션에서만 활성화.
    // Google Analytics(gtag) 플러그인보다 반드시 먼저 로드되어야 함
    ...(!isPreview ? [[
      'docusaurus-plugin-cookie-consent',
      {
        title: getLocalizedConfigValue('cookieConsentTitle'),
        description: getLocalizedConfigValue('cookieConsentDescription'),
        acceptAllText: getLocalizedConfigValue('cookieConsentAcceptAllText'),
        rejectOptionalText: getLocalizedConfigValue('cookieConsentRejectOptionalText'),
        rejectAllText: getLocalizedConfigValue('cookieConsentRejectAllText'),
        toastMode: true,
        categories: {
          necessary: {
            label: getLocalizedConfigValue('cookieConsentCategoryNecessaryLabel'),
            description: getLocalizedConfigValue('cookieConsentCategoryNecessaryDescription'),
          },
          analytics: {
            label: getLocalizedConfigValue('cookieConsentCategoryAnalyticsLabel'),
            description: getLocalizedConfigValue('cookieConsentCategoryAnalyticsDescription'),
          },
          marketing: { enabled: false },
          functional: { enabled: false },
        },
        googleConsentMode: {
          enabled: true,
        },
      },
    ]] : []),
    ...(!isPreview ? [[
      '@docusaurus/plugin-google-gtag',
      {
        trackingID: 'G-98B2Y5C3H6',
        anonymizeIP: true,
      },
    ]] : []),
    ...(!isPreview ? [[
      '@signalwire/docusaurus-plugin-llms-txt',
      {
        // v2.0 API 구조로 수정
        markdown: {
          enableFiles: false,
          // relativePaths: true,
          // includeBlog: false,
          // includePages: false,
          // includeDocs: true,
          // includeVersionedDocs: false,
          // excludeRoutes: ['/platform/biostar_air/**', '/device/**'],
        },
        llmsTxt: {
          siteTitle: 'Suprema Docs',
          siteDescription: "Check out all of Suprema's products and BioStar related information here.",
          enableLlmsFullTxt: true,
          includeBlog: false,
          includePages: true,
          includeDocs: true,
          includeVersionedDocs: false, // llms.txt에서는 기본값이 false
          excludeRoutes: [
            '/common/**',
            '/_unused/**',
            '/products/**',
            '/en/products/**',
            '/es/products/**',
            '/ja/products/**',
            '/fr/products/**',
            '/bsx-license-calculator/**',
          ],
          autoSectionDepth: 2
        }
      },
    ]] : []),
  ],
  markdown: {
    mermaid: true,
    parseFrontMatter: async (params) => {
      // Reuse the default parser
      const result = await params.defaultParseFrontMatter(params);
      const isPartial = params.filePath.includes("/_") || params.filePath.includes("\\_");
      if (isPartial) {
        return result;
      }
      // TODO fix weird undefined case!
      const isDefaultLocale =
        process.env.DOCUSAURUS_CURRENT_LOCALE === "undefined" ||
        typeof process.env.DOCUSAURUS_CURRENT_LOCALE === "undefined" ||
        process.env.DOCUSAURUS_CURRENT_LOCALE === "ko";
      const isI18n = params.filePath.includes("/i18n/") || params.filePath.includes("\\i18n\\");
      if (isDefaultLocale) {
        result.frontMatter.isTranslationMissing = false;
      } else {
        result.frontMatter.isTranslationMissing = !isI18n;
      }
      return result;
    },
    hooks: {
      onBrokenMarkdownLinks: 'warn'
    },
    remarkRehypeOptions: {
      footnoteLabel: getLocalizedConfigValue('remarkRehypeOptions_footnotes'),
    },
  },
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'https://supremadocs.blob.core.windows.net/img/sns_img02.jpg',
      ...(isPreview ? {
        announcementBar: {
          id: 'annoucementbar',
          content: getLocalizedConfigValue('announcementBar'),
          backgroundColor: '#FFB27D',
          textColor: '#091E42',
          isCloseable: false,
      }} : null
      // {
      //   announcementBar: {
      //     id: 'annoucementbar',
      //     content: getLocalizedConfigValue('noticeChanglog'),
      //     backgroundColor: '#091E42',
      //     textColor: '#fff',
      //     isCloseable: false,
      // }}
      ),
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: 'Docs',
        logo: {
          alt: 'Suprema Docs',
          src: 'https://supremadocs.blob.core.windows.net/img/suprema-logo.svg',
          srcDark: 'https://supremadocs.blob.core.windows.net/img/suprema-logo-white.svg',
          width: '120px',
        },
        items: [
          {
            type: 'dropdown',
            label: 'Platforms',
            position: 'right',
            items: [
              {
                type: 'doc',
                label: 'BioStar X',
                docId: 'platform/biostar_x/index'
              },
              {
                type: 'doc',
                label: 'BioStar X Mobile',
                docId: 'platform/biostar_x_mobile/index'
              },
              {
                type: 'doc',
                label: 'BioStar Air',
                docId: 'platform/biostar_air/index'
              },
              {
                type: 'doc',
                label: 'CLUe',
                docId: 'platform/clue/index'
              }
            ]
          },
          {
            type: 'dropdown',
            label: 'AI Cameras',
            position: 'right',
            items: [
              {
                type: 'doc',
                label: 'ViOnyx',
                docId: 'device/vionyx/index'
              },
              {
                type: 'doc',
                label: 'ViOnyx Web Server',
                docId: 'device/vionyx_webserver/index'
              },
            ]
          },
          {
            type: 'dropdown',
            label: 'Devices',
            className: 'navbar-devices',
            position: 'right',
            items: [
               {
                  type: 'doc',
                  label: 'BioStation 3 Max',
                  docId: 'device/biostation_3_max/index'
               },
               {
                  type: 'doc',
                  label: 'BioEntry W3',
                  docId: 'device/bioentry_w3/index'
               },
               {
                  type: 'doc',
                  label: 'BioStation 2a',
                  docId: 'device/biostation_2a/index'
               },
               {
                  type: 'doc',
                  label: 'BioStation 3',
                  docId: 'device/biostation_3/index'
               },
               {
                  type: 'doc',
                  label: 'BioStation 3 (CLUe)',
                  docId: 'device/biostation_3_clue/index'
               },
               {
                  type: 'doc',
                  label: 'FaceStation F2',
                  docId: 'device/facestation_f2/index'
               },
               {
                  type: 'doc',
                  label: 'FaceStation 2',
                  docId: 'device/facestation_2/index'
               },
               {
                  type: 'doc',
                  label: 'BioLite N2',
                  docId: 'device/biolite_n2/index'
               },
               {
                  type: 'doc',
                  label: 'BioLite N2 (CLUe)',
                  docId: 'device/biolite_n2_clue/index'
               },
               {
                  type: 'doc',
                  label: 'BioEntry W2',
                  docId: 'device/bioentry_w2/index'
               },
               {
                  type: 'doc',
                  label: 'BioEntry P2',
                  docId: 'device/bioentry_p2/index'
               },
               {
                  type: 'doc',
                  label: 'BioEntry R2',
                  docId: 'device/bioentry_r2/index'
               },
               {
                  type: 'doc',
                  label: 'X-Station 2',
                  docId: 'device/xstation_2/index'
               },
               {
                  type: 'doc',
                  label: 'X-Station 2 (CLUe)',
                  docId: 'device/xstation_2_clue/index'
               },
               {
                  type: 'doc',
                  label: 'XPass Q2',
                  docId: 'device/xpass_q2/index'
               },
               {
                  type: 'doc',
                  label: 'XPass 2',
                  docId: 'device/xpass_2/index'
               },
               {
                  type: 'doc',
                  label: 'XPass 2a',
                  docId: 'device/xpass_2a/index'
               },
               {
                  type: 'doc',
                  label: 'XPass D2',
                  docId: 'device/xpass_d2/index'
               },
               {
                  type: 'doc',
                  label: 'XPass S2',
                  docId: 'device/xpass_s2/index'
               },
               {
                  type: 'doc',
                  label: 'CoreStation 20',
                  docId: 'device/corestation_20/index'
               },
               {
                  type: 'doc',
                  label: 'CoreStation',
                  docId: 'device/corestation_40/index'
               },
               {
                  type: 'doc',
                  label: 'Enclosure',
                  docId: 'device/enclosure/index'
               },
               {
                  type: 'doc',
                  label: 'Door Interface',
                  docId: 'device/doorinterface/index'
               },
               {
                  type: 'doc',
                  label: 'Input Module',
                  docId: 'device/inputmodule/index'
               },
               {
                  type: 'doc',
                  label: 'Output Module',
                  docId: 'device/outputmodule/index'
               },
               {
                  type: 'doc',
                  label: 'Door Module',
                  docId: 'device/doormodule/index'
               },
               {
                  type: 'doc',
                  label: 'Secure I/O 2',
                  docId: 'device/securemodule/index'
               },
               {
                  type: 'doc',
                  label: 'Extended Module',
                  docId: 'device/extendedmodule/index'
               },
               {
                  type: 'doc',
                  label: 'Extended Module-SC',
                  docId: 'device/extendedmodule_sc/index'
               },
               {
                  type: 'doc',
                  label: 'Device Manager',
                  docId: 'device/device_manager/index'
               },
               {
                  type: 'doc',
                  label: 'CoreStation Setup Manager',
                  docId: 'device/corestation_setup_manager/index'
               }
            ]
          },
          {
            type: 'dropdown',
            label: 'Integration',
            position: 'right',
            items: [
              {
                type: 'doc',
                label: 'Genetec',
                docId: 'integration/genetec/index'
              },
              {
                type: 'doc',
                label: 'Gallagher',
                docId: 'integration/gallagher/index'
              },
              {
                type: 'doc',
                label: 'Software House',
                docId: 'integration/ccure/software-house-index'
              },
              {
                type: 'doc',
                label: 'Milestone',
                docId: 'integration/milestone/index'
              }
            ]
          },
          {
            type: 'dropdown',
            label: 'Developers',
            position: 'right',
            items: [
              {
                label: 'BioStar X API',
                to: '/developer/bsxapi'
              },
              {
                label: 'CLUe API',
                to: '/developer/clue'
              },
              {
                label: 'ViOnyx AI Camera API',
                to: '/developer/vionyx'
              },
              {
                label: 'BioStar Air Developer',
                to: 'https://developers.biostarair.com',
                target: '_blank',
              },
              {
                label: 'BioStar Device SDK',
                to: 'developer/biostar_sdk/start',
              },
              {
                label: 'BioStar 2 API',
                to: 'https://bs2api.biostar2.com',
                target: '_blank',
              },
              {
                label: 'Suprema G-SDK',
                to: 'https://supremainc.github.io/g-sdk',
                target: '_blank',
              },
              // {
              //   label: 'SVP Android SDK',
              //   to: 'https://kb.supremainc.com/svpsdk/doku.php',
              //   target: '_blank',
              // },
            ]
          },
          {
            type: 'doc',
            label: 'Reference',
            position: 'right',
            docId: 'reference/index'
          },
          {
            to: 'changelog',
            label: 'Changelog',
            // className: 'changeNew',
            position: 'right',
          },
          {
            type: 'doc',
            label: 'Legal',
            position: 'right',
            docId: 'legal/disclaimers'
          },
          {
            type: 'search',
            position: 'right',
          },
          {
            type: 'custom-askAi',
            position: 'right',
          },
          {
            type: 'localeDropdown',
            position: 'right',
          }
        ].filter(Boolean),
      },
      footer: {
        style: 'light',
        logo: {
          alt: 'Suprema Security & biometrics',
          src: 'https://supremadocs.blob.core.windows.net/img/suprema-logo-bottom.svg',
          width: '173px',
        },
        copyright: getLocalizedConfigValue('copyright'),
      },
      prism: {
        additionalLanguages: [ 'csharp', 'powershell', 'bash', 'javascript', 'go', 'python', 'java', 'sql', 'ini', 'http', 'cpp' ],
        theme: prismThemes.github,
        darkTheme: prismThemes.vsDark,
      },
      zoom: {
        selector: '.markdown :not(em, div) > img:not(.ico):not(.useMap)',
        background: {
          light: 'rgb(255, 255, 255)',
          dark: 'rgb(50, 50, 50)'
        },
        // options you can specify via https://github.com/francoischalifour/medium-zoom#usage
        config: {}
      },
      algolia: {
        appId: !isPreview ? 'G6Y3H2PNC3' : '11LXF9EJH7',
        apiKey: !isPreview ? '92bd6ee7b06d5a3ec46d8056d39e710a' : '4882650c3591013a4db2f9211c31c4f4',
        indexName: !isPreview ? 'SPDocs' : 'supremaincio',
        insights: true,
        contextualSearch: true,
        searchParameters: {
          attributesToHighlight: [],
          attributesToSnippet: [
            'content:35', 'hierarchy.lvl0', 'hierarchy.lvl1', 'hierarchy.lvl2', 'hierarchy.lvl3', 'hierarchy.lvl4', 'sidelvl2', 'sidelvl3', 'sidelvl4'
          ],
          snippetEllipsisText: '…'
        }
      },
    })};

export default config;
