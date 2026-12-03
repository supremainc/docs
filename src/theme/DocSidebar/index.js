import React, { useMemo } from 'react';
import DocSidebar from '@theme-original/DocSidebar';
import { useDocsSidebar } from '@docusaurus/plugin-content-docs/client';
import { translate } from '@docusaurus/Translate';

/*
 * 제품 문서(매뉴얼) 왼쪽 메뉴 맨 위에 '제품 디렉터리' 링크와 구분선을 넣습니다.
 *
 * - 대상: 첫 항목이 제품 제목(className: 'p-title')인 사이드바. sidebars.js에 제품을 추가하면 자동으로 적용됩니다.
 * - 제외: 아래 EXCLUDED에 적은 사이드바 (제품 매뉴얼이 아닌 문서)
 */
const EXCLUDED = new Set(['legal', 'cookie', 'referenceHub', 'glossary', 'reference', 'howto']);

export default function DocSidebarWrapper(props) {
  const current = useDocsSidebar();

  const sidebar = useMemo(() => {
    const items = props.sidebar;
    const first = Array.isArray(items) ? items[0] : null;
    if (!current || EXCLUDED.has(current.name) || !first || first.className !== 'p-title') return items;
    return [
      {
        type: 'link',
        label: translate({ id: 'homeNav.directory', message: '제품 디렉터리' }),
        href: '/products',
        className: 'sidebar-directory-link',
      },
      { type: 'html', value: '<hr />', className: 'sidebar-directory-divider' },
      ...items,
    ];
  }, [props.sidebar, current]);

  return <DocSidebar {...props} sidebar={sidebar} />;
}
