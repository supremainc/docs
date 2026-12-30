import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import { usePluginData } from '@docusaurus/useGlobalData';
import { translate } from '@docusaurus/Translate';
import SearchBar from '@theme/SearchBar';
import HomeShell from '@site/src/components/HomeShell';
import AiIcon from '@site/src/components/AiIcon';
import useStaticImage from '@site/src/utils/useStaticImage';
import { useProductCatalog } from '@site/src/components/ProductCatalog';
import bsxImage from './biostarx-home.webp';
import airImage from './biostarair-home.webp';
import bannerDirectoryImage from './banner-directory.webp';
import bannerHowtoImage from './banner-howto.webp';
import bannerHowtoEnImage from './banner-howto-en.webp';
import bannerHubImage from './banner-hub.webp';
import styles from './index.module.css';
import {
  buildWebsite,
  buildOrganization,
  getInLanguage,
  websiteId,
  organizationId,
} from '@site/src/utils/structuredData';

const t = (id, message) => translate({ id, message });

function HomepageStructuredData() {
  const { siteConfig, i18n: { currentLocale } } = useDocusaurusContext();
  const siteUrl = siteConfig.url;
  const homeUrl = `${siteUrl}${useBaseUrl('/')}`;
  const inLanguage = getInLanguage(currentLocale);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganization(siteUrl),
      buildWebsite(siteUrl, siteConfig.tagline, inLanguage),
      {
        '@type': 'WebPage',
        '@id': `${homeUrl}#webpage`,
        url: homeUrl,
        name: siteConfig.title,
        description: siteConfig.tagline,
        inLanguage,
        isPartOf: { '@id': websiteId(siteUrl) },
        about: { '@id': organizationId(siteUrl) },
        publisher: { '@id': organizationId(siteUrl) },
      },
    ],
  };

  return (
    <Head>
      <script type='application/ld+json'>{JSON.stringify(graph)}</script>
    </Head>
  );
}

/* ---------- 1. 제목 + 검색 ---------- */
function Hero() {
  return (
    <div className={styles.heroRow}>
      <section className={styles.hero}>
        <Heading as='h1' className={styles.heroTitle}>
          {t('home.hero.title', '어떤 문서를 찾고 계신가요?')}
        </Heading>
        <p className={styles.heroLead}>
          {t('home.hero.lead1', '플랫폼, 장치, 인테그레이션, API·SDK 문서를 한곳에서 찾아보세요.')}
        </p>
        <div className={styles.heroSearch}>
          <SearchBar placeholder={t('home.hero.searchPlaceholder', '제품명이나 키워드로 문서 검색')} />
        </div>
      </section>
      <AiCard />
    </div>
  );
}

/* ---------- 2. 플랫폼 소개 (온프레미스/클라우드 전환) ---------- */
function usePlatforms() {
  return [
    {
      key: 'x',
      tab: t('home.platform.tab.onprem', '온프레미스 · BioStar X'),
      title: 'BioStar X',
      // 로고 속 BioStar 글자 높이가 Air 로고와 같아지도록 높이를 정함 (X 마크 때문에 글자가 그림 높이의 약 60%)
      logo: { light: '/img/logo/platform-biostar-x.svg', dark: '/img/logo/platform-biostar-x-dark.svg', height: 42 },
      headline: t('home.platform.x.headline', '통합된 보안, 신뢰의 완성'),
      desc: t('home.platform.x.desc', 'BioStar X는 최고 수준의 생체 인증 출입 통제와 영상 관제를 결합한 슈프리마의 통합 보안 플랫폼입니다. 대형 엔터프라이즈 환경에 필요한 확장성, 가용성, 보안성을 모두 갖췄습니다.'),
      features: [
        t('home.platform.x.feature1', '하나의 화면에서 통합 관제 및 대응'),
        t('home.platform.x.feature2', '확장될수록, 더 강력해지는 인프라'),
      ],
      image: bsxImage,
      imagePosition: '15% 25%',
      quickLinks: [
        { label: t('home.platform.x.link.install', '설치 가이드'), to: '/platform/biostar_x/express-install' },
        { label: t('home.platform.x.link.requirements', '시스템 요구사항'), to: '/platform/biostar_x/system-requirements' },
        { label: t('home.platform.x.link.license', '라이선스 계산기'), to: '/bsx-license-calculator' },
        { label: t('home.platform.x.link.addDevice', '장치 추가하기'), to: '/platform/biostar_x/settings-adding-devices' },
        { label: t('home.platform.x.link.users', '사용자 관리'), to: '/platform/biostar_x/how-to-guide-user' },
        { label: 'BioStar X API', to: '/developer/bsxapi' },
      ],
      primary: { label: t('home.platform.x.primary', 'BioStar X 문서 보기'), to: '/platform/biostar_x/' },
      secondary: { label: 'BioStar X Mobile', to: '/platform/biostar_x_mobile/' },
    },
    {
      key: 'air',
      tab: t('home.platform.tab.cloud', '클라우드 · BioStar Air'),
      title: 'BioStar Air',
      logo: { light: '/img/logo/platform-biostar-air.svg', dark: '/img/logo/platform-biostar-air-dark.svg', height: 26 },
      headline: t('home.platform.air.headline', 'Zero on-prem, 클라우드로 완성하는 출입 통제'),
      desc: t('home.platform.air.desc', 'BioStar Air는 세계에서 가장 진보된 생체 인증 장치를 클라우드와 연결하는 유일한 출입 통제 솔루션입니다. 사용자 등록부터 출입 권한 설정, 이벤트 모니터링까지 클라우드에서 처리하세요.'),
      features: [
        t('home.platform.air.feature1', '서버 없이 클라우드로 운영'),
        t('home.platform.air.feature2', '어디서나 장치와 권한을 원격 관리'),
        t('home.platform.air.feature3', '모바일 앱으로 관리하고 출입하기'),
      ],
      image: airImage,
      imagePosition: 'center 30%',
      quickLinks: [
        { label: t('home.platform.air.link.start', '시작하기'), to: '/platform/biostar_air/getting-started' },
        { label: t('home.platform.air.link.hardware', '하드웨어 설치하기'), to: '/platform/biostar_air/hardware-setup' },
        { label: t('home.platform.air.link.addDevice', '장치 등록하기'), to: '/platform/biostar_air/manage-device-with-app' },
        { label: t('home.platform.air.link.access', '출입 권한 설정'), to: '/platform/biostar_air/manage-access-authority' },
        { label: 'BioStar Air Developer', href: 'https://developers.biostarair.com' },
      ],
      primary: { label: t('home.platform.air.primary', 'BioStar Air 문서 보기'), to: '/platform/biostar_air/' },
    },
  ];
}

/*
 * 마지막에 고른 플랫폼 탭을 브라우저 탭이 열려 있는 동안 기억합니다.
 * 문서로 이동했다가 뒤로 가기로 돌아와도 고른 탭이 그대로 보입니다.
 */
const PLATFORM_KEY = 'suprema-docs-home-platform';
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function useSavedPlatform(keys) {
  const [active, setActive] = useState(keys[0]);
  useIsomorphicLayoutEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(PLATFORM_KEY);
      if (keys.includes(saved)) setActive(saved);
    } catch {
      // 저장소를 쓸 수 없는 환경에서는 첫 번째 탭을 보여 줌
    }
  }, []);
  const select = (key) => {
    setActive(key);
    try {
      window.sessionStorage.setItem(PLATFORM_KEY, key);
    } catch {
      // 저장하지 못해도 탭 전환은 그대로 동작
    }
  };
  return [active, select];
}

function PlatformSection() {
  const platforms = usePlatforms();
  const staticImage = useStaticImage();
  const [active, setActive] = useSavedPlatform(platforms.map((x) => x.key));

  return (
    <section className={styles.platform} aria-label={t('home.platform.ariaLabel', '플랫폼 소개')}>
      <div className={styles.segmented} role='tablist'>
        {platforms.map((x) => (
          <button
            key={x.key}
            type='button'
            role='tab'
            id={`platform-tab-${x.key}`}
            aria-selected={x.key === active}
            aria-controls={`platform-panel-${x.key}`}
            className={clsx(styles.segment, x.key === active && styles.segmentActive)}
            onClick={() => setActive(x.key)}
          >
            {x.tab}
          </button>
        ))}
      </div>

      {/*
        두 카드를 같은 자리에 겹쳐 두고 선택한 카드만 보여 줍니다.
        카드 높이는 내용이 더 많은 쪽에 맞춰 늘어나므로, 버튼이 잘리지 않고 탭을 바꿔도 아래 내용이 움직이지 않습니다.
      */}
      <div className={styles.platformStack}>
        {platforms.map((x) => (
          <div
            key={x.key}
            className={clsx(styles.platformCard, x.key !== active && styles.platformHidden)}
            role='tabpanel'
            id={`platform-panel-${x.key}`}
            aria-labelledby={`platform-tab-${x.key}`}
            aria-hidden={x.key !== active}
          >
            <div className={styles.platformBody}>
              <Heading as='h2' className={styles.platformTitle}>
                <ThemedImage
                  alt={x.title}
                  sources={{ light: staticImage(x.logo.light), dark: staticImage(x.logo.dark) }}
                  style={{ height: x.logo.height }}
                />
              </Heading>
              <p className={styles.platformHeadline}>{x.headline}</p>
              <p className={styles.platformDesc}>{x.desc}</p>
              <ul className={styles.features}>
                {x.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className={styles.quick}>
                <p className={styles.quickLabel}>{t('home.platform.quickLabel', '문서 바로가기')}</p>
                <ul className={styles.quickLinks}>
                  {x.quickLinks.map((l) => (
                    <li key={l.label}>
                      <Link {...(l.href ? { href: l.href, target: '_blank', rel: 'noopener noreferrer' } : { to: l.to })}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.actions}>
                <Link className={styles.btnPrimary} to={x.primary.to}>{x.primary.label}</Link>
                {x.secondary && <Link className={styles.btnSecondary} to={x.secondary.to}>{x.secondary.label}</Link>}
              </div>
            </div>
            <div className={styles.platformMedia}>
              <img src={x.image} alt='' loading='eager' decoding='async' style={{ objectPosition: x.imagePosition }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 3. 제품 디렉터리 · 제품 활용 가이드 · Document Hub 배너 ---------- */
/*
 * 배너 그림은 실제 자료로 만든 사진입니다(src/pages/banner-*.webp).
 * - directory: 제품 사진 / howto: '마스터 관리자' 가이드의 장치 화면 / hub: PDF 매뉴얼 표지
 */
function BannerImage({ src, bleed }) {
  return <img className={clsx(styles.bannerImage, bleed && styles.bannerImageBleed)} src={src} alt='' width='140' height='133' decoding='async' />;
}

function EntryBanners() {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  // 영어·스페인어·일본어는 문서 본문과 같이 영문 화면을 사용
  const howtoImage = currentLocale === 'ko' ? bannerHowtoImage : bannerHowtoEnImage;
  return (
    <section className={styles.banners}>
      <div className={clsx(styles.banner, styles.bannerDirectory)}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>{t('home.banner.directory.eyebrow', '제품 디렉터리')}</p>
          <Heading as='h2' className={styles.bannerTitle}>{t('home.banner.directory.title', '모든 장치 문서를 한곳에서')}</Heading>
          <p className={styles.bannerDesc}>{t('home.banner.directory.desc', 'AI 카메라부터 컨트롤러까지, 모든 장치 문서를 분류와 인증 방식별로 찾아보세요.')}</p>
          <Link className={styles.bannerBtn} to='/products'>{t('home.banner.directory.button', '제품 디렉터리 보기')}</Link>
        </div>
        <BannerImage src={bannerDirectoryImage} />
      </div>

      <div className={clsx(styles.banner, styles.bannerHowto)}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>{t('home.banner.howto.eyebrow', 'How-to Articles')}</p>
          <Heading as='h2' className={styles.bannerTitle}>{t('home.banner.howto.title', '따라 하기 쉬운 단계별 안내')}</Heading>
          <p className={styles.bannerDesc}>{t('home.banner.howto.desc', '사용자 중심의 제품 활용 가이드나 기술 문서를 확인해보세요.')}</p>
          <Link className={styles.bannerBtn} to='/how-to/'>{t('home.banner.howto.button', 'How-to Articles 보기')}</Link>
        </div>
        <BannerImage src={howtoImage} bleed />
      </div>

      <div className={clsx(styles.banner, styles.bannerHub)}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>Document Hub</p>
          <Heading as='h2' className={styles.bannerTitle}>{t('home.banner.hub.title', '제품 문서 자료실')}</Heading>
          <p className={styles.bannerDesc}>{t('home.banner.hub.desc', '원하는 제품 문서를 바로 내려받으세요.')}</p>
          <ul className={styles.docTypes}>
            <li>{t('home.banner.hub.type.manual', '매뉴얼')}</li>
            <li>{t('home.banner.hub.type.releaseNote', '릴리스 노트')}</li>
            <li>{t('home.banner.hub.type.drilling', '드릴링 템플릿')}</li>
            <li>{t('home.banner.hub.type.ae', 'A&E')}</li>
          </ul>
          <Link className={styles.bannerBtn} to='/dochub'>{t('home.banner.hub.button', 'Document Hub 바로 가기')}</Link>
        </div>
        <BannerImage src={bannerHubImage} />
      </div>
    </section>
  );
}

/* ---------- 새 소식·자주 찾는 문서에 쓰는 제품 사진 ---------- */
/*
 * 문서 주소(/device/corestation_20/...)로 제품 목록(ProductCatalog)에서 제품을 찾아 사진이나 로고를 보여 줍니다.
 * 제품 목록에 사진을 추가하면 여기에도 자동으로 나타나고, 사진이 없는 제품은 문서 아이콘을 보여 줍니다.
 */
const X_MARK = '/img/logo/mark-biostar-x.svg';

function useProductLookup() {
  const catalog = useProductCatalog();
  return useMemo(() => {
    const map = new Map();
    Object.values(catalog).flat().forEach((p) => {
      const m = p.url.match(/^\/(\w+)\/([^/?#]+)/);
      if (m) map.set(`${m[1]}/${m[2]}`, p);
    });
    return (url) => {
      const m = url.match(/\/(platform|device|integration|developer)\/([^/?#]+)/);
      return m ? map.get(`${m[1]}/${m[2]}`) : undefined;
    };
  }, [catalog]);
}

function ProductThumb({ product, compare, className }) {
  const staticImage = useStaticImage();
  const catalog = useProductCatalog();
  let content;
  if (compare) {
    // 제품 비교 문서: 두 장치를 나란히 표시
    content = ['biostation_3', 'bioentry_w3'].map((key) => {
      const p = catalog.biometric.find((d) => d.key === key);
      return p && <img key={key} src={p.photo} alt='' loading='lazy' decoding='async' />;
    });
  } else if (product?.photo) {
    content = <img src={product.photo} alt='' loading='lazy' decoding='async' />;
  } else if (product?.key.startsWith('biostar_x')) {
    content = <img className={styles.thumbMark} src={staticImage(X_MARK)} alt='' loading='lazy' decoding='async' />;
  } else if (product?.logo) {
    content = (
      <ThemedImage alt='' sources={{ light: staticImage(product.logo.light), dark: staticImage(product.logo.dark) }} />
    );
  } else {
    content = (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M6 3h8l4 4v14H6z' />
        <path d='M14 3v4h4M9 12h6M9 16h6' />
      </svg>
    );
  }
  return (
    <span className={clsx(styles.thumb, compare && styles.thumbCompare, className)} aria-hidden='true'>
      {content}
    </span>
  );
}

/* ---------- 4. 새 소식 (업데이트 내역에서 자동): 같은 달끼리 묶은 목록 ---------- */
function groupByMonth(items) {
  const groups = [];
  items.forEach((n) => {
    const last = groups[groups.length - 1];
    if (last && last.ym === n.ym) last.items.push(n);
    else groups.push({ ym: n.ym, month: n.month, year: n.year, items: [n] });
  });
  return groups;
}

function News({ items }) {
  const findProduct = useProductLookup();
  if (!items || items.length === 0) return null;
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <Heading as='h2' className={styles.sectionTitle}>{t('home.news.title', '새 소식')}</Heading>
        <Link className={styles.sectionMore} to='/changelog'>{t('home.news.more', '업데이트 내역 전체 보기 →')}</Link>
      </div>
      {groupByMonth(items).map((g) => (
        <div key={g.ym} className={styles.newsGroup}>
          <p className={styles.newsDate}>
            <span className={styles.newsMonth}>{g.month}</span>{' '}
            <span className={styles.newsYear}>{g.year}</span>
          </p>
          <ul className={styles.newsList}>
            {g.items.map((n) => (
              <li key={`${n.product}-${n.href}`}>
                <Link className={styles.newsItem} to={n.href}>
                  <ProductThumb className={styles.newsThumb} product={findProduct(n.href)} />
                  <span className={styles.newsProduct}>{n.product}</span>
                  <span className={styles.newsText}>
                    <span className={styles.newsTitle}>{n.title}</span>
                    {n.summary && <span className={styles.newsSummary}>{n.summary}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

/* ---------- 5. 자주 찾는 문서 (src/data/popular-docs.json) ---------- */
function useDocTypeLabels() {
  return {
    install: t('home.popular.type.install', '설치 가이드'),
    guide: t('home.popular.type.guide', '사용자 가이드'),
    spec: t('home.popular.type.spec', '제품 사양'),
    release: t('home.popular.type.release', '릴리스 노트'),
    api: t('home.popular.type.api', 'API 문서'),
    howto: t('home.popular.type.howto', '활용 가이드'),
    reference: t('home.popular.type.reference', '참고 문서'),
  };
}

/* 문서 유형 글자색: 설치 가이드는 버건디, 사용자 가이드류는 파란색, 나머지는 회색 */
const TYPE_COLOR = {
  install: styles.typeInstall,
  guide: styles.typeGuide,
  howto: styles.typeGuide,
  api: styles.typeGuide,
};

function PopularDocs({ items }) {
  const typeLabels = useDocTypeLabels();
  const findProduct = useProductLookup();
  if (!items || items.length === 0) return null;
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <Heading as='h2' className={styles.sectionTitle}>{t('home.popular.title', '자주 찾는 문서')}</Heading>
      </div>
      <ul className={styles.popularList}>
        {items.map((d) => (
          <li key={d.path}>
            <Link className={styles.popularItem} to={d.path}>
              <ProductThumb product={findProduct(d.path)} compare={d.path.startsWith('/reference/compares')} />
              <span className={styles.popularText}>
                {typeLabels[d.type] && (
                  <span className={clsx(styles.popularType, TYPE_COLOR[d.type])}>{typeLabels[d.type]}</span>
                )}
                <span className={styles.popularTitle}>{d.title}</span>
                {d.product && <span className={styles.popularMeta}>{d.product}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 6. AI 어시스턴트 안내 ---------- */
/*
 * AI 어시스턴트 바로 열기: 슈프리마 문서(llms.txt)를 참고하라는 질문을 넣은 채로 각 AI 서비스를 새 탭에서 엽니다.
 * - 모두 주소(?q=)로 질문을 넣어 엶
 * - Gemini: Gemini 앱은 주소로 질문을 받지 않아, Google 검색의 AI 모드(Gemini 기반, udm=50)로 엶
 *   (문서 페이지의 'Copy page' 버튼과 같은 방식)
 */
const AI_SERVICES = [
  { key: 'chatgpt', name: 'ChatGPT', url: (q) => `https://chatgpt.com/?q=${encodeURIComponent(q)}` },
  { key: 'claude', name: 'Claude', url: (q) => `https://claude.ai/new?q=${encodeURIComponent(q)}` },
  { key: 'perplexity', name: 'Perplexity', url: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
  { key: 'gemini', name: 'Gemini', url: (q) => `https://www.google.com/search?udm=50&q=${encodeURIComponent(q)}` },
];

function AiCard() {
  const { siteConfig } = useDocusaurusContext();
  const llmsUrl = `${siteConfig.url}${useBaseUrl('/llms.txt')}`;
  const prompt = translate(
    { id: 'home.ai.prompt', message: '다음 문서를 참고해서 슈프리마 제품에 대한 내 질문에 답해 줘: {url}' },
    { url: llmsUrl },
  );
  const [status, setStatus] = useState('');
  const flash = (msg) => {
    setStatus(msg);
    setTimeout(() => setStatus(''), 4000);
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(llmsUrl);
      flash(t('home.ai.copied', '복사됨'));
    } catch {
      flash('');
    }
  };

  return (
    <aside className={styles.aiCard} aria-labelledby='home-ai-title'>
      <Heading as='h2' id='home-ai-title' className={styles.aiTitle}>
        <svg width='18' height='18' viewBox='0 0 24 24' aria-hidden='true'>
          <defs>
            <linearGradient id='home-ai-spark' x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stopColor='#4f6bed' />
              <stop offset='0.55' stopColor='#9b5de5' />
              <stop offset='1' stopColor='#e0457b' />
            </linearGradient>
          </defs>
          <path fill='url(#home-ai-spark)' d='M12 2l2.2 6.3 6.3 2.2-6.3 2.2L12 19l-2.2-6.3-6.3-2.2 6.3-2.2z' />
          <path fill='url(#home-ai-spark)' d='M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z' />
        </svg>
        {t('home.ai.title', 'AI 어시스턴트와 함께 보기')}
      </Heading>
      <p className={styles.aiDesc}>
        {t('home.ai.desc2', '슈프리마 문서를 기준으로 답하도록 AI 어시스턴트를 바로 열 수 있습니다.')}
      </p>
      <div className={styles.aiButtons}>
        {AI_SERVICES.map((s) => (
          <a
            key={s.key}
            className={styles.aiBtn}
            href={s.url(prompt)}
            target='_blank'
            rel='noopener noreferrer'
          >
            <AiIcon name={s.key} size={16} />
            {s.name}
          </a>
        ))}
      </div>
      <p className={styles.aiFoot}>
        <button type='button' className={styles.aiLinkBtn} onClick={copyAddress}>
          {t('home.ai.copyAddress', '다른 AI 도구용 주소(llms.txt) 복사')}
        </button>
        <span className={styles.aiStatus} aria-live='polite'>{status}</span>
      </p>
    </aside>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const { news, popular } = usePluginData('home-data') || {};

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageStructuredData />
      <HomeShell>
        <div className={styles.page}>
          <Hero />
          <EntryBanners />
          <PlatformSection />
          <News items={news} />
          <PopularDocs items={popular} />
        </div>
      </HomeShell>
    </Layout>
  );
}
