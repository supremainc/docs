import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import ThemedImage from '@theme/ThemedImage';
import Link from '@docusaurus/Link';
import { Redirect, useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { translate } from '@docusaurus/Translate';
import HomeShell from '@site/src/components/HomeShell';
import useStaticImage from '@site/src/utils/useStaticImage';
import { useProductCatalog, useDeviceCategories, useDocExists, useOtherCategories } from '@site/src/components/ProductCatalog';
import styles from './styles.module.css';

const t = (id, message) => translate({ id, message });

/*
 * 예전 제품 짧은 주소(/products?name=bs3m 등)는 그대로 각 제품 문서로 이동합니다.
 * (제품 포장재 QR 코드 등에서 사용)
 */
const SHORT_NAMES = {
  xpq2: '/device/xpass_q2/',
  bs3m: '/device/biostation_3_max/',
  vqf12r: '/device/vionyx/',
  bew3: '/device/bioentry_w3/',
  cs20: '/device/corestation_20/',
  di24: '/device/doorinterface/',
  xp2: '/device/xpass_2/',
  xpd2: '/device/xpass_d2/',
  bs2a: '/device/biostation_2a/',
  bs3: '/device/biostation_3/',
  xs2: '/device/xstation_2/',
  bep2: '/device/bioentry_p2/',
  ber2: '/device/bioentry_r2/',
  bew2: '/device/bioentry_w2/',
  cs40: '/device/corestation_40/',
  im120: '/device/inputmodule/',
  om120: '/device/outputmodule/',
  bln2: '/device/biolite_n2/',
  fs2: '/device/facestation_2/',
  fsf2: '/device/facestation_f2/',
  xps2: '/device/xpass_s2/',
  xp2a: '/device/xpass_2a/',
};

/* 인증 방식 필터: 제품 태그 기준 */
const AUTH_FILTERS = [
  { key: 'face', tag: 'Face', label: () => t('directory.auth.face', '얼굴') },
  { key: 'fingerprint', tag: 'Fingerprint', label: () => t('directory.auth.fingerprint', '지문') },
  { key: 'qr', tag: 'QR/Barcode', label: () => t('directory.auth.qr', 'QR/바코드') },
];

function ProductCard({ product }) {
  const staticImage = useStaticImage();
  const external = /^https?:\/\//.test(product.url);
  const linkProps = external ? { href: product.url, target: '_blank', rel: 'noopener noreferrer' } : { to: product.url };
  return (
    <Link {...linkProps} className={styles.card}>
      <span className={styles.cardContent}>
        {product.logo ? (
          <span className={styles.cardLogo}>
            <ThemedImage
              alt={product.logo.suffix ? `${product.title.replace(` ${product.logo.suffix}`, '')}` : product.title}
              sources={{ light: staticImage(product.logo.light), dark: staticImage(product.logo.dark) }}
              style={{ height: product.logo.height }}
            />
            {product.logo.suffix && <span className={styles.cardLogoSuffix}>{product.logo.suffix}</span>}
          </span>
        ) : (
          <span className={styles.cardName}>{product.title}</span>
        )}
        {product.desc && (
          <span className={styles.cardDesc} dangerouslySetInnerHTML={{ __html: product.desc.replace(/<br\s*\/?>/gi, ' ') }} />
        )}
        <span className={styles.cardLink}>
          {external ? t('directory.card.linkExternal', '사이트 열기 ↗') : t('directory.card.link', '문서 보기 →')}
        </span>
      </span>
      {(product.photo || product.img) && (
        <span
          className={clsx(styles.cardImage, product.photo && styles.cardPhoto)}
          style={product.photo && product.photoScale ? { '--photo-scale': product.photoScale } : undefined}
        >
          <img src={product.photo || product.img} alt='' loading='lazy' decoding='async' />
        </span>
      )}
    </Link>
  );
}

function Checkbox({ checked, onChange, label, count }) {
  return (
    <label className={styles.check}>
      <input type='checkbox' checked={checked} onChange={onChange} />
      <span className={styles.checkLabel}>{label}</span>
      {count !== undefined && <span className={styles.checkCount}>{count}</span>}
    </label>
  );
}

function ProductDirectory() {
  const catalog = useProductCatalog();
  const deviceCategories = useDeviceCategories();
  const otherCategories = useOtherCategories();
  const categories = useMemo(
    () => [
      { key: 'platform', label: t('catalog.category.platform', '플랫폼'), items: catalog.platform },
      ...deviceCategories,
      ...otherCategories.map((c) => ({ ...c, ignoreAuth: true })),
    ],
    [catalog, deviceCategories, otherCategories],
  );

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [catFilter, setCatFilter] = useState([]);
  const [authFilter, setAuthFilter] = useState([]);

  const toggleIn = (list, setList, key) =>
    setList(list.includes(key) ? list.filter((k) => k !== key) : [...list, key]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const authTags = AUTH_FILTERS.filter((a) => authFilter.includes(a.key)).map((a) => a.tag);
    return categories
      .filter((c) => catFilter.length === 0 || catFilter.includes(c.key))
      .map((c) => {
        let items = c.items.filter(
          (p) =>
            (!q || p.title.toLowerCase().includes(q)) &&
            (c.ignoreAuth || authTags.every((tag) => (p.tags || []).includes(tag))),
        );
        if (sort === 'name') items = [...items].sort((a, b) => a.title.localeCompare(b.title));
        return { ...c, items };
      })
      .filter((c) => c.items.length > 0);
  }, [categories, query, sort, catFilter, authFilter]);

  const total = visible.reduce((n, c) => n + c.items.length, 0);
  const hasFilter = query || catFilter.length || authFilter.length;
  const reset = () => {
    setQuery('');
    setCatFilter([]);
    setAuthFilter([]);
  };

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label={t('directory.breadcrumb.aria', '현재 위치')}>
        <Link to='/'>{t('homeNav.group.home', '홈')}</Link>
        <span aria-hidden='true'>/</span>
        <span aria-current='page'>{t('homeNav.directory', '제품 디렉터리')}</span>
      </nav>
      <Heading as='h1' className={styles.title}>{t('homeNav.directory', '제품 디렉터리')}</Heading>
      <p className={styles.lead}>
        {t('directory.lead', '슈프리마 플랫폼과 장치 문서를 한곳에서 찾아보세요. 분류와 인증 방식으로 필터링하여 볼 수 있습니다.')}
      </p>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' aria-hidden='true'>
            <circle cx='11' cy='11' r='7.5' />
            <path d='m20.5 20.5-4-4' />
          </svg>
          <input
            type='search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('directory.search.placeholder', '제품 이름으로 찾기')}
            aria-label={t('directory.search.placeholder', '제품 이름으로 찾기')}
          />
        </label>
        <div className={styles.toolbarRight}>
          <span className={styles.total} aria-live='polite'>
            {translate(
              { id: 'directory.total', message: '{count}개 제품' },
              { count: total },
            )}
          </span>
          <select className={styles.sort} value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t('directory.sort.aria', '정렬')}>
            <option value='default'>{t('directory.sort.default', '기본순')}</option>
            <option value='name'>{t('directory.sort.name', '이름순')}</option>
          </select>
        </div>
      </div>

      <div className={styles.layout}>
        <aside className={styles.filters} aria-label={t('directory.filters.aria', '필터')}>
          <fieldset>
            <legend>{t('directory.filters.category', '분류')}</legend>
            {categories.map((c) => (
              <Checkbox
                key={c.key}
                label={c.label}
                count={c.items.length}
                checked={catFilter.includes(c.key)}
                onChange={() => toggleIn(catFilter, setCatFilter, c.key)}
              />
            ))}
          </fieldset>
          <fieldset>
            <legend>{t('directory.filters.auth', '인증 방식')}</legend>
            {AUTH_FILTERS.map((a) => (
              <Checkbox
                key={a.key}
                label={a.label()}
                checked={authFilter.includes(a.key)}
                onChange={() => toggleIn(authFilter, setAuthFilter, a.key)}
              />
            ))}
          </fieldset>
          {hasFilter ? (
            <button type='button' className={styles.reset} onClick={reset}>
              {t('directory.filters.reset', '필터 초기화')}
            </button>
          ) : null}
        </aside>

        <div className={styles.results}>
          {visible.length === 0 && (
            <p className={styles.empty}>{t('directory.empty', '조건에 맞는 제품이 없습니다. 필터를 바꿔 보세요.')}</p>
          )}
          {visible.map((c) => (
            <section key={c.key} className={styles.category}>
              <Heading as='h2' className={styles.categoryTitle}>
                {c.label} <span className={styles.categoryCount}>{c.items.length}</span>
              </Heading>
              <div className={styles.grid}>
                {c.items.map((p) => (
                  <ProductCard key={p.key} product={p} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const { search } = useLocation();
  const name = search ? new URLSearchParams(search).get('name') : null;
  const { siteConfig } = useDocusaurusContext();
  const docExists = useDocExists();
  // 문서가 아직 없는 제품(예: main의 XPass 2a)이나 모르는 이름이면 홈으로
  const path = SHORT_NAMES[name] && docExists(SHORT_NAMES[name]) ? SHORT_NAMES[name] : '/';
  // 주소 끝 '/' 여부는 사이트 설정(trailingSlash)을 따름
  const target = useBaseUrl(siteConfig.trailingSlash === false && path !== '/' ? path.replace(/\/$/, '') : path);

  // 짧은 주소로 들어온 경우: 해당 제품 문서로 이동 (모르는 이름이면 홈으로)
  if (name) return <Redirect to={target} />;

  return (
    <Layout
      title={t('homeNav.directory', '제품 디렉터리')}
      description={t('directory.lead', '슈프리마 플랫폼과 장치 문서를 한곳에서 찾아보세요. 분류와 인증 방식으로 필터링하여 볼 수 있습니다.')}
    >
      <HomeShell>
        <ProductDirectory />
      </HomeShell>
    </Layout>
  );
}
