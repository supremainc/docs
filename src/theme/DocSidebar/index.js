import React, { useMemo } from 'react';
import DocSidebar from '@theme-original/DocSidebar';
import { useDocsSidebar } from '@docusaurus/plugin-content-docs/client';
import { translate } from '@docusaurus/Translate';

/*
 * 문서 왼쪽 메뉴 맨 위에 '들어온 곳으로 돌아가는' 링크와 구분선을 넣습니다.
 *
 * 1. 홈 메뉴에서만 들어오는 문서(제품 기능 및 사양 비교, 제품 활용 가이드, 용어집 등) → '홈'
 *    대상: 아래 HOME_SIDEBARS에 적은 사이드바
 * 2. 제품 활용 가이드 안의 문서 묶음(BioStar 2 시스템 구성, BioStar X 보안 강화 등) → '제품 활용 가이드'
 *    대상: 첫 항목(제목)이 how-to/ 아래 문서인 사이드바. 새 묶음을 추가해도 자동 적용
 * 3. 제품 매뉴얼 → '제품 디렉터리'
 *    대상: 첫 항목이 제품 제목(className: 'p-title')인 사이드바. sidebars.js에 제품을 추가하면 자동 적용
 *
 * 법적 고지 등 NO_LINK_SIDEBARS는 링크를 넣지 않습니다.
 */
const HOME_SIDEBARS = new Set(['howto', 'reference', 'referenceHub', 'glossary']);
const NO_LINK_SIDEBARS = new Set(['legal', 'cookie']);

function backLinkFor(name, first) {
  if (NO_LINK_SIDEBARS.has(name)) return null;
  if (HOME_SIDEBARS.has(name)) {
    return { label: translate({ id: 'homeNav.group.home', message: '홈' }), href: '/', className: 'sidebar-back-link sidebar-back-home' };
  }
  if (!first || first.className !== 'p-title') return null;
  // 화면에 그릴 때 사이드바 항목은 문서 ID 대신 주소(href)를 가짐
  if (/\/how-to\/[^/]+/.test(first.href || '')) {
    return { label: translate({ id: 'homeNav.howto', message: 'How-to Articles' }), href: '/how-to/', className: 'sidebar-back-link sidebar-back-howto' };
  }
  return { label: translate({ id: 'homeNav.directory', message: '제품 디렉터리' }), href: '/products', className: 'sidebar-back-link sidebar-directory-link' };
}

export default function DocSidebarWrapper(props) {
  const current = useDocsSidebar();

  const sidebar = useMemo(() => {
    const items = props.sidebar;
    const first = Array.isArray(items) ? items[0] : null;
    const back = current ? backLinkFor(current.name, first) : null;
    if (!back) return items;
    return [
      { type: 'link', ...back },
      { type: 'html', value: '<hr />', className: 'sidebar-directory-divider' },
      ...items,
    ];
  }, [props.sidebar, current]);

  return <DocSidebar {...props} sidebar={sidebar} />;
}
