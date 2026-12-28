import React, { useState } from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useBaseUrl, { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import { usePluginData } from '@docusaurus/useGlobalData';
import { translate } from '@docusaurus/Translate';
import SearchBar from '@theme/SearchBar';
import HomeShell from '@site/src/components/HomeShell';
import AiIcon from '@site/src/components/AiIcon';
import bsxImage from './biostarx_sec2_1.webp';
import airImage from './biostarair-home.webp';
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

/* ---------- 작은 아이콘 ---------- */
const FEATURE_ICONS = {
  monitor: <><rect x='3' y='4' width='18' height='12' rx='2' /><path d='M8 20h8M12 16v4M7 12l3-3 2 2 4-4' /></>,
  layers: <><path d='M12 3l9 5-9 5-9-5 9-5z' /><path d='M3 13l9 5 9-5' /></>,
  link: <><path d='M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1' /><path d='M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1' /></>,
  cloud: <path d='M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z' />,
  globe: <><circle cx='12' cy='12' r='9' /><path d='M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18' /></>,
  phone: <><rect x='7' y='2.5' width='10' height='19' rx='2' /><path d='M11 18h2' /></>,
};

function FeatureIcon({ name }) {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
      {FEATURE_ICONS[name]}
    </svg>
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
          {t('home.hero.lead1', '플랫폼, 장치, 인테그레이션, API·SDK 문서를 한곳에서 찾아보세요.')}{' '}
          {t('home.hero.lead2', '설치부터 연동까지, 하려는 작업에 맞는 문서를 바로 찾을 수 있습니다.')}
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
      eyebrow: t('index.biostarx.subtitle', '통합된 보안, 신뢰의 완성'),
      title: 'BioStar X',
      // 로고 속 BioStar 글자 높이가 Air 로고와 같아지도록 높이를 정함 (X 마크 때문에 글자가 그림 높이의 약 60%)
      logo: { light: '/img/logo/platform-biostar-x.svg', dark: '/img/logo/platform-biostar-x-dark.svg', height: 42 },
      desc: t('index.biostarx.description', ''),
      image: bsxImage,
      imagePosition: 'center',
      features: [
        { icon: 'monitor', label: t('home.platform.x.feature1', '하나의 화면에서 통합 관제 및 대응') },
        { icon: 'layers', label: t('home.platform.x.feature2', '확장될수록, 더 강력해지는 인프라') },
        { icon: 'link', label: t('home.platform.x.feature3', '제약 없는 통합과 연결') },
      ],
      quickLinks: [
        { label: t('home.platform.x.link.install', '설치 가이드'), to: '/platform/biostar_x/express-install' },
        { label: t('home.platform.x.link.requirements', '시스템 요구사항'), to: '/platform/biostar_x/system-requirements' },
        { label: t('home.platform.x.link.license', '라이선스 계산기'), to: '/bsx-license-calculator' },
        { label: t('home.platform.x.link.addDevice', '장치 추가하기'), to: '/platform/biostar_x/settings-adding-devices' },
        { label: t('home.platform.x.link.users', '사용자 관리'), to: '/platform/biostar_x/how-to-guide-user' },
        { label: 'BioStar X API', to: '/developer/bsxapi' },
      ],
      primary: { label: t('home.platform.x.primary', 'BioStar X 문서 보기 →'), to: '/platform/biostar_x/' },
      secondary: { label: 'BioStar X Mobile', to: '/platform/biostar_x_mobile/' },
    },
    {
      key: 'air',
      tab: t('home.platform.tab.cloud', '클라우드 · BioStar Air'),
      eyebrow: t('home.platform.air.eyebrow', 'Zero on-prem.'),
      title: 'BioStar Air',
      logo: { light: '/img/logo/platform-biostar-air.svg', dark: '/img/logo/platform-biostar-air-dark.svg', height: 26 },
      desc: t('index.biostarair.description', ''),
      image: airImage,
      imagePosition: 'center 30%',
      features: [
        { icon: 'cloud', label: t('home.platform.air.feature1', '서버 없이 클라우드로 운영') },
        { icon: 'globe', label: t('home.platform.air.feature2', '어디서나 장치와 권한을 원격 관리') },
        { icon: 'phone', label: t('home.platform.air.feature3', '모바일 앱으로 관리하고 출입하기') },
      ],
      quickLinks: [
        { label: t('home.platform.air.link.start', '시작하기'), to: '/platform/biostar_air/getting-started' },
        { label: t('home.platform.air.link.hardware', '하드웨어 설치하기'), to: '/platform/biostar_air/hardware-setup' },
        { label: t('home.platform.air.link.addDevice', '장치 등록하기'), to: '/platform/biostar_air/manage-device-with-app' },
        { label: t('home.platform.air.link.access', '출입 권한 설정'), to: '/platform/biostar_air/manage-access-authority' },
        { label: 'BioStar Air Developer', href: 'https://developers.biostarair.com' },
      ],
      primary: { label: t('home.platform.air.primary', 'BioStar Air 문서 보기 →'), to: '/platform/biostar_air/' },
    },
  ];
}

function PlatformSection() {
  const platforms = usePlatforms();
  const { withBaseUrl } = useBaseUrlUtils();
  const [active, setActive] = useState('x');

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
              <p className={styles.platformEyebrow}>{x.eyebrow}</p>
              <Heading as='h2' className={styles.platformTitle}>
                <ThemedImage
                  alt={x.title}
                  sources={{ light: withBaseUrl(x.logo.light), dark: withBaseUrl(x.logo.dark) }}
                  style={{ height: x.logo.height }}
                />
              </Heading>
              <p className={styles.platformDesc}>{x.desc}</p>
              <ul className={styles.features}>
                {x.features.map((f) => (
                  <li key={f.label}>
                    <span className={styles.featureIcon}><FeatureIcon name={f.icon} /></span>
                    {f.label}
                  </li>
                ))}
              </ul>
              <div className={styles.quick}>
                <p className={styles.quickLabel}>{t('home.platform.quickLabel', '문서 바로가기')}</p>
                <div className={styles.chips}>
                  {x.quickLinks.map((l) => (
                    <Link
                      key={l.label}
                      className={styles.chip}
                      {...(l.href ? { href: l.href, target: '_blank', rel: 'noopener noreferrer' } : { to: l.to })}
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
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
function DirectoryIllustration() {
  return (
    <div className={clsx(styles.illus, styles.illusDirectory)} aria-hidden='true'>
      {[false, true, false, false].map((active, i) => (
        <span key={i} className={clsx(styles.tile, active && styles.tileActive)}>
          <i className={styles.tileThumb} />
          <i className={styles.tileLine} />
          <i className={clsx(styles.tileLine, styles.tileLineShort)} />
        </span>
      ))}
    </div>
  );
}

/* 순서대로 따라 하는 단계 목록 그림 */
function HowtoIllustration() {
  return (
    <div className={clsx(styles.illus, styles.illusHowto)} aria-hidden='true'>
      {['done', 'active', 'todo'].map((state) => (
        <span key={state} className={clsx(styles.step, state === 'active' && styles.stepActive)}>
          <i className={clsx(styles.stepDot, state === 'todo' && styles.stepDotTodo)}>
            {state === 'done' && (
              <svg width='14' height='14' viewBox='0 0 14 14' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round'>
                <path d='M2.5 7.5l3 3 6-7' />
              </svg>
            )}
          </i>
          <i className={styles.stepLine} />
          <i className={clsx(styles.stepLine, styles.stepLineShort)} />
        </span>
      ))}
    </div>
  );
}

function HubIllustration() {
  return (
    <div className={clsx(styles.illus, styles.illusHub)} aria-hidden='true'>
      <span className={clsx(styles.sheet, styles.sheetBack)} />
      <span className={clsx(styles.sheet, styles.sheetMiddle)} />
      <span className={clsx(styles.sheet, styles.sheetFront)}>
        <i className={styles.sheetHead} />
        <i /><i /><i /><i />
      </span>
      <span className={styles.downloadBadge}>
        <svg width='22' height='24' viewBox='0 0 22 24' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M11 3v14M5 11l6 6 6-6M4 21h14' />
        </svg>
      </span>
    </div>
  );
}

function EntryBanners() {
  return (
    <section className={styles.banners}>
      <div className={clsx(styles.banner, styles.bannerDirectory)}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>{t('home.banner.directory.eyebrow', '제품 디렉터리')}</p>
          <Heading as='h2' className={styles.bannerTitle}>{t('home.banner.directory.title', '모든 장치 문서를 한곳에서')}</Heading>
          <p className={styles.bannerDesc}>{t('home.banner.directory.desc', 'AI 카메라부터 컨트롤러까지, 모든 장치 문서를 분류와 인증 방식별로 찾아보세요.')}</p>
          <Link className={styles.bannerBtn} to='/products'>{t('home.banner.directory.button', '제품 디렉터리 보기 →')}</Link>
        </div>
        <DirectoryIllustration />
      </div>

      <div className={clsx(styles.banner, styles.bannerHowto)}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>{t('home.banner.howto.eyebrow', '제품 활용 가이드')}</p>
          <Heading as='h2' className={styles.bannerTitle}>{t('home.banner.howto.title', '따라 하기 쉬운 단계별 안내')}</Heading>
          <p className={styles.bannerDesc}>{t('home.banner.howto.desc', '장치와 소프트웨어를 실제 업무에 맞게 설정하고 활용하는 방법을 알아보세요.')}</p>
          <Link className={styles.bannerBtn} to='/how-to/'>{t('home.banner.howto.button', '제품 활용 가이드 보기 →')}</Link>
        </div>
        <HowtoIllustration />
      </div>

      <div className={clsx(styles.banner, styles.bannerHub)}>
        <div className={styles.bannerText}>
          <p className={styles.bannerEyebrow}>Document Hub</p>
          <Heading as='h2' className={styles.bannerTitle}>{t('home.banner.hub.title', '필요한 문서를 바로 다운로드')}</Heading>
          <p className={styles.bannerDesc}>{t('home.banner.hub.desc', '슈프리마 제품의 문서 파일을 종류별로 골라 바로 내려받으세요.')}</p>
          <ul className={styles.docTypes}>
            <li>{t('home.banner.hub.type.manual', '매뉴얼')}</li>
            <li>{t('home.banner.hub.type.releaseNote', '릴리스 노트')}</li>
            <li>{t('home.banner.hub.type.drilling', '드릴링 템플릿')}</li>
            <li>{t('home.banner.hub.type.ae', 'A&E 사양서')}</li>
          </ul>
          <Link className={styles.bannerBtn} to='/dochub'>{t('home.banner.hub.button', 'Document Hub 바로 가기 →')}</Link>
        </div>
        <HubIllustration />
      </div>
    </section>
  );
}

/* ---------- 새 소식·자주 찾는 문서 공통 카드: 첫 줄(날짜 또는 순위 + 제품명) → 제목 → 설명 ---------- */
function DocCard({ to, lead, label, title, summary }) {
  return (
    <Link className={styles.docCard} to={to}>
      <span className={styles.docMeta}>
        <span className={styles.docLead}>{lead}</span>
        {label && <span className={styles.docLabel}>{label}</span>}
      </span>
      <span className={styles.docTitle}>{title}</span>
      {summary && <span className={styles.docSummary}>{summary}</span>}
    </Link>
  );
}

/* ---------- 4. 새 소식 (업데이트 내역에서 자동) ---------- */
function News({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <div>
          <Heading as='h2' className={styles.sectionTitle}>{t('home.news.title', '새 소식')}</Heading>
          <p className={styles.sectionDesc}>{t('home.news.desc', '최근 추가되거나 변경된 제품 문서를 확인하세요.')}</p>
        </div>
        <Link className={styles.sectionMore} to='/changelog'>{t('home.news.more', '업데이트 내역 전체 보기 →')}</Link>
      </div>
      <ul className={styles.docGrid}>
        {items.map((n) => (
          <li key={`${n.product}-${n.href}`}>
            <DocCard to={n.href} lead={n.date} label={n.product} title={n.title} summary={n.summary} />
          </li>
        ))}
      </ul>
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

function PopularDocs({ items }) {
  const typeLabels = useDocTypeLabels();
  if (!items || items.length === 0) return null;
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <div>
          <Heading as='h2' className={styles.sectionTitle}>{t('home.popular.title', '자주 찾는 문서')}</Heading>
          <p className={styles.sectionDesc}>{t('home.popular.desc', '다른 사용자들이 많이 찾는 문서를 살펴보세요.')}</p>
        </div>
      </div>
      <ol className={styles.docGrid}>
        {items.map((d, i) => (
          <li key={d.path}>
            <DocCard
              to={d.path}
              lead={String(i + 1).padStart(2, '0')}
              label={
                d.product && typeLabels[d.type]
                  ? translate({ id: 'home.popular.badge', message: '{product} {type}' }, { product: d.product, type: typeLabels[d.type] })
                  : d.product || typeLabels[d.type]
              }
              title={d.title}
            />
          </li>
        ))}
      </ol>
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
