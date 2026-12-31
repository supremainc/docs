import React from 'react';
import clsx from 'clsx';
import { ThemeClassNames } from '@docusaurus/theme-common';
import { translate } from '@docusaurus/Translate';
import HomeBreadcrumbItem from '@theme/DocBreadcrumbs/Items/Home';
import styles from './styles.module.css';

/**
 * 문서가 아닌 화면(제품 디렉터리, Document Hub)의 현재 위치 표시.
 * 문서 화면의 현재 위치 표시(src/theme/DocBreadcrumbs)와 같은 모양입니다: [집 아이콘] > 현재 페이지
 */
export default function PageBreadcrumb({ label }) {
  return (
    <nav
      className={clsx(ThemeClassNames.docs.docBreadcrumbs, styles.breadcrumb)}
      aria-label={translate({ id: 'theme.docs.breadcrumbs.navAriaLabel', message: 'Breadcrumbs' })}
    >
      <ul className='breadcrumbs'>
        <HomeBreadcrumbItem />
        <li className='breadcrumbs__item breadcrumbs__item--active'>
          <span className='breadcrumbs__link' aria-current='page'>{label}</span>
        </li>
      </ul>
    </nav>
  );
}
