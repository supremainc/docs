/**
 * Docusaurus 기본 BlogSidebar/Desktop을 복사해 맨 위에 '홈' 링크와 구분선을 추가하고, 홈 왼쪽 메뉴와 같은 모양으로 바꿨습니다.
 * (업데이트 내역은 홈 메뉴에서만 들어오므로 홈으로 돌아가는 길을 둡니다)
 * 원본: @docusaurus/theme-classic/lib/theme/BlogSidebar/Desktop
 */
import React, { memo } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import {
  useVisibleBlogSidebarItems,
  BlogSidebarItemList,
} from '@docusaurus/plugin-content-blog/client';
import BlogSidebarContent from '@theme/BlogSidebar/Content';
import styles from './styles.module.css';

const ListComponent = ({ items }) => {
  return (
    <BlogSidebarItemList
      items={items}
      ulClassName={clsx(styles.sidebarItemList, 'clean-list')}
      liClassName={styles.sidebarItem}
      linkClassName={styles.sidebarItemLink}
      linkActiveClassName={styles.sidebarItemLinkActive}
    />
  );
};

function BlogSidebarDesktop({ sidebar }) {
  const items = useVisibleBlogSidebarItems(sidebar.items);
  return (
    <aside className={styles.aside}>
      <nav
        className={clsx(styles.sidebar, 'thin-scrollbar')}
        aria-label={translate({
          id: 'theme.blog.sidebar.navAriaLabel',
          message: 'Blog recent posts navigation',
          description: 'The ARIA label for recent posts in the blog sidebar',
        })}
      >
        <Link to='/' className={styles.homeLink}>
          <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
            <path d='M3 10.5 12 3l9 7.5' />
            <path d='M5 9.5V21h14V9.5' />
            <path d='M10 21v-6h4v6' />
          </svg>
          {translate({ id: 'homeNav.group.home', message: '홈' })}
        </Link>
        <hr className={styles.divider} />
        <div className={styles.sidebarItemTitle}>{translate({ id: 'homeNav.changelog', message: '업데이트 내역' })}</div>
        <BlogSidebarContent
          items={items}
          ListComponent={ListComponent}
          yearGroupHeadingClassName={styles.yearGroupHeading}
        />
      </nav>
    </aside>
  );
}
export default memo(BlogSidebarDesktop);
