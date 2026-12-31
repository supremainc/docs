import React, { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import ThemedImage from '@theme/ThemedImage';
import { useLocation } from '@docusaurus/router';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import { translate } from '@docusaurus/Translate';
import { NavbarSecondaryMenuFiller } from '@docusaurus/theme-common';
import { useNavbarMobileSidebar } from '@docusaurus/theme-common/internal';
import { useProductCatalog, useDeviceCategories, useDocExists } from '@site/src/components/ProductCatalog';
import useStaticImage from '@site/src/utils/useStaticImage';
import styles from './styles.module.css';

/* ---------- 아이콘 (24px, 선 아이콘) ---------- */
const ICON_PATHS = {
  grid: (
    <>
      <rect x='3' y='3' width='7' height='7' rx='1.5' />
      <rect x='14' y='3' width='7' height='7' rx='1.5' />
      <rect x='3' y='14' width='7' height='7' rx='1.5' />
      <rect x='14' y='14' width='7' height='7' rx='1.5' />
    </>
  ),
  compare: (
    <>
      <rect x='3' y='3' width='18' height='18' rx='2.5' />
      <path d='M12 3v18M6.5 9H9M6.5 13H9M15 9h2.5M15 13h2.5' />
    </>
  ),
  book: (
    <>
      <path d='M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z' />
      <path d='M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z' />
    </>
  ),
  download: (
    <>
      <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
      <path d='M7 10l5 5 5-5M12 15V3' />
    </>
  ),
  history: (
    <>
      <path d='M3.5 12A8.5 8.5 0 1 1 5.4 17.3' />
      <path d='M3 8.5l.5 3.5L7 11M12 7.5V12l3 2' />
    </>
  ),
  glossary: (
    <>
      <path d='M4 19.5V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-1.5z' />
      <path d='M4 19.5A2 2 0 0 1 6 17.5h14' />
      <path d='M9.5 13.5l2.5-7 2.5 7M10.4 11h3.2' />
    </>
  ),
  chevronRight: <path d='M9 6l6 6-6 6' />,
  chevronDown: <path d='M6 9l6 6 6-6' />,
};

export function Icon({ name, size = 18, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ---------- 왼쪽 메뉴 데이터 ---------- */
function useHomeNav() {
  const catalog = useProductCatalog();
  const deviceCategories = useDeviceCategories();
  const docExists = useDocExists();

  return useMemo(() => {
    const t = (id, message) => translate({ id, message });
    const toItem = (p) => ({
      ...(/^https?:\/\//.test(p.url) ? { label: p.title, href: p.url } : { label: p.title, to: p.url }),
      logo: p.logo, // 플랫폼은 로고로 표시
    });

    return {
      home: [
        { label: t('homeNav.directory', '제품 디렉터리'), to: '/products', icon: 'grid' },
        { label: t('homeNav.compares', '제품 기능 및 사양 비교'), to: '/reference/compares/', icon: 'compare' },
        {
          label: t('homeNav.howto', 'How-to Articles'),
          to: '/how-to/',
          icon: 'book',
          // 펼치면 보이는 하위 문서 (onlyIfDoc: 문서가 있을 때만 표시)
          children: [
            { label: t('homeNav.howto.hardening', 'BioStar X 보안 강화'), to: '/how-to/bsx_hardening/' },
            { label: t('homeNav.howto.bs2', 'BioStar 2 기술 자료'), to: '/how-to/bs2_technical_resources/', onlyIfDoc: true },
            { label: t('homeNav.howto.common', '공통 기술 자료'), to: '/how-to/common_technical_resources/', onlyIfDoc: true },
          ].filter((c) => !c.onlyIfDoc || docExists(c.to)),
        },
        { label: 'Document Hub', to: '/dochub', icon: 'download' },
        { label: t('homeNav.changelog', '업데이트 내역'), to: '/changelog', icon: 'history' },
        { label: t('homeNav.glossary', '용어집'), to: '/reference/glossary', icon: 'glossary' },
      ],
      groups: [
        { key: 'platform', label: t('homeNav.group.platform', '플랫폼'), items: catalog.platform.map(toItem) },
        {
          key: 'device',
          label: t('homeNav.group.device', '장치'),
          categories: deviceCategories.map((c) => ({ key: c.key, label: c.label, items: c.items.map(toItem) })),
        },
        { key: 'integration', label: t('homeNav.group.integration', '인테그레이션'), items: catalog.integration.map(toItem) },
        { key: 'developer', label: t('homeNav.group.developer', '개발자 센터'), items: catalog.developer.map(toItem) },
        { key: 'apps', label: t('homeNav.group.apps', '앱·도구'), items: catalog.apps.map(toItem) },
      ],
    };
  }, [catalog, deviceCategories, docExists]);
}

/* ---------- 왼쪽 메뉴 ---------- */
function useIsActive() {
  const { pathname } = useLocation();
  const { withBaseUrl } = useBaseUrlUtils();
  const norm = (p) => p.replace(/\/+$/, '');
  return (to) => Boolean(to) && norm(pathname) === norm(withBaseUrl(to));
}

/* 왼쪽 메뉴 로고: 제품 디렉터리 카드 로고의 약 56% 크기 */
const NAV_LOGO_SCALE = 0.56;

function NavLogo({ logo, label }) {
  const staticImage = useStaticImage();
  return (
    <span className={clsx(styles.navLogo, logo.suffix && styles.navLogoSuffixed)}>
      <ThemedImage
        alt={logo.suffix ? label.replace(` ${logo.suffix}`, '') : label}
        sources={{ light: staticImage(logo.light), dark: staticImage(logo.dark) }}
        style={{ height: Math.round(logo.height * NAV_LOGO_SCALE) }}
      />
      {logo.suffix && <span className={styles.navLogoSuffix}>{logo.suffix}</span>}
    </span>
  );
}

function NavLink({ item, isActive, depth = 0, showIcon = false }) {
  const active = isActive(item.to);
  const linkProps = item.href
    ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
    : { to: item.to };
  return (
    <Link
      {...linkProps}
      className={clsx(styles.navItem, depth > 0 && styles.navItemNested, active && styles.navItemActive)}
      aria-current={active ? 'page' : undefined}
    >
      {showIcon && item.icon && <Icon name={item.icon} className={styles.navIcon} />}
      {item.logo ? <NavLogo logo={item.logo} label={item.label} /> : <span>{item.label}</span>}
    </Link>
  );
}

function Toggle({ label, count, open, onClick, variant = 'section' }) {
  return (
    <button
      type='button'
      className={clsx(variant === 'section' ? styles.sectionToggle : styles.subToggle)}
      aria-expanded={open}
      onClick={onClick}
    >
      {variant === 'sub' && <Icon name='chevronRight' size={14} className={clsx(styles.subChevron, styles.chevron, open && styles.chevronOpen)} />}
      <span className={styles.toggleLabel}>{label}</span>
      <span className={styles.toggleMeta}>
        <span className={styles.count}>{count}</span>
        {variant === 'section' && <Icon name='chevronRight' size={16} className={clsx(styles.chevron, open && styles.chevronOpen)} />}
      </span>
    </button>
  );
}

/* 펼치기/접기: 내용을 항상 그려 두고 높이를 부드럽게 바꿉니다. 접힌 내용은 화면 읽기 프로그램과 키보드 탐색에서 제외됩니다. */
function Collapse({ open, children }) {
  return (
    <div className={clsx(styles.collapse, open && styles.collapseOpen)} inert={!open ? true : undefined}>
      <div className={styles.collapseInner}>{children}</div>
    </div>
  );
}

const OPEN_STATE_KEY = 'suprema-docs-home-nav-open';

/*
 * 메뉴는 같은 단계에서 하나만 펼쳐집니다.
 * - 1단계: 제품 활용 가이드(home.…), 플랫폼, 장치, 인테그레이션 등
 * - 2단계: 장치 안의 분류(device.…)
 */
const levelOf = (key) => (key.startsWith('home.') || !key.includes('.') ? 'top' : key.split('.')[0]);

function openOnly(state, key) {
  const next = {};
  Object.keys(state).forEach((k) => {
    if (state[k] && levelOf(k) !== levelOf(key)) next[k] = true;
  });
  next[key] = true;
  return next;
}

export function HomeSidebar({ mobile = false }) {
  const nav = useHomeNav();
  const isActive = useIsActive();
  const [open, setOpen] = useState({});
  // 처음 화면을 그릴 때는 애니메이션 없이 이전 상태를 복원하고, 그 뒤부터 애니메이션을 켭니다.
  const [animate, setAnimate] = useState(false);

  // 문서로 이동했다가 돌아와도 펼쳐 둔 메뉴가 그대로 있도록, 브라우저 탭이 열려 있는 동안 상태를 기억합니다.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.sessionStorage.getItem(OPEN_STATE_KEY) || '{}');
      if (saved && typeof saved === 'object') {
        setOpen(Object.keys(saved).filter((k) => saved[k]).reduce(openOnly, {}));
      }
    } catch {
      // 저장소를 쓸 수 없는 환경에서는 모두 닫힌 상태로 시작
    }
    const id = window.requestAnimationFrame(() => window.requestAnimationFrame(() => setAnimate(true)));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const navRef = useRef(null);

  const toggle = (key, event) => {
    const button = event.currentTarget;
    // 위쪽 메뉴가 닫히면서 방금 누른 메뉴가 화면 밖으로 밀려나면 다시 보이게 스크롤
    window.setTimeout(() => {
      const nav = navRef.current;
      if (!nav) return;
      const offset = button.getBoundingClientRect().top - nav.getBoundingClientRect().top;
      if (offset < 0) nav.scrollTop += offset - 12;
    }, 280);
    setOpen((s) => {
      const next = s[key] ? { ...s, [key]: false } : openOnly(s, key);
      try {
        window.sessionStorage.setItem(OPEN_STATE_KEY, JSON.stringify(next));
      } catch {
        // 저장하지 못해도 메뉴 동작에는 영향 없음
      }
      return next;
    });
  };

  return (
    <nav ref={navRef} className={clsx(styles.sidebar, mobile && styles.sidebarMobile, !animate && styles.noAnimate)} aria-label={translate({ id: 'homeNav.ariaLabel', message: '문서 메뉴' })}>
      <div className={styles.homeGroup}>
        <Link to='/' className={styles.groupTitle}>{translate({ id: 'homeNav.group.home', message: '홈' })}</Link>
        {nav.home.map((item) =>
          item.children && item.children.length ? (
            <div key={item.to}>
              <div className={styles.homeItemRow}>
                <NavLink item={item} isActive={isActive} showIcon />
                <button
                  type='button'
                  className={styles.homeItemToggle}
                  aria-expanded={!!open[`home.${item.to}`]}
                  aria-label={translate(
                    { id: 'homeNav.expand', message: '{label} 하위 메뉴 펼치기' },
                    { label: item.label },
                  )}
                  onClick={(e) => toggle(`home.${item.to}`, e)}
                >
                  <Icon name='chevronRight' size={14} className={clsx(styles.chevron, open[`home.${item.to}`] && styles.chevronOpen)} />
                </button>
              </div>
              <Collapse open={!!open[`home.${item.to}`]}>
                <div className={styles.homeSub}>
                  {item.children.map((child) => (
                    <NavLink key={child.to} item={child} isActive={isActive} depth={1} />
                  ))}
                </div>
              </Collapse>
            </div>
          ) : (
            <NavLink key={item.to} item={item} isActive={isActive} showIcon />
          ),
        )}
      </div>

      {nav.groups.map((group) => {
        const count = group.categories
          ? group.categories.reduce((n, c) => n + c.items.length, 0)
          : group.items.length;
        const isOpen = !!open[group.key];
        return (
          <div key={group.key} className={styles.group}>
            <Toggle label={group.label} count={count} open={isOpen} onClick={(e) => toggle(group.key, e)} />
            <Collapse open={isOpen}>
              <div className={styles.groupBody}>
                {group.items && group.items.map((item) => (
                  <NavLink key={item.label} item={item} isActive={isActive} />
                ))}
                {group.categories && group.categories.map((cat) => {
                  const subKey = `${group.key}.${cat.key}`;
                  const subOpen = !!open[subKey];
                  return (
                    <div key={cat.key}>
                      <Toggle variant='sub' label={cat.label} count={cat.items.length} open={subOpen} onClick={(e) => toggle(subKey, e)} />
                      <Collapse open={subOpen}>
                        <div className={styles.subBody}>
                          {cat.items.map((item) => (
                            <NavLink key={item.to} item={item} isActive={isActive} depth={1} />
                          ))}
                        </div>
                      </Collapse>
                    </div>
                  );
                })}
              </div>
            </Collapse>
          </div>
        );
      })}
    </nav>
  );
}

/*
 * 모바일: 상단 ☰ 버튼을 누르면 왼쪽 메뉴를 보여 줌 (문서 페이지의 모바일 메뉴와 같은 방식).
 * '← 주 메뉴로 돌아가기'를 누르면 상단 메뉴(홈, 제품 디렉터리 등)가 나옵니다.
 */
function MobileMenu() {
  const mobileSidebar = useNavbarMobileSidebar();
  // 링크를 누르면 메뉴를 닫음 (펼치기 버튼은 그대로 둠)
  const closeOnLink = (e) => {
    if (e.target.closest('a')) mobileSidebar.toggle();
  };
  return (
    <div onClick={closeOnLink}>
      <HomeSidebar mobile />
    </div>
  );
}

export function HomeMobileMenu() {
  return <NavbarSecondaryMenuFiller component={MobileMenu} props={{}} />;
}

/**
 * 홈·제품 디렉터리 공통 틀: 왼쪽 메뉴 + 본문
 * 색상 값(라이트/다크)은 src/css/custom.scss의 --sd-* 에 있습니다.
 */
export default function HomeShell({ children, className }) {
  return (
    <div className={clsx(styles.root, className)}>
      <HomeMobileMenu />
      <div className={styles.shell}>
        <aside className={styles.aside}>
          <HomeSidebar />
        </aside>
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
