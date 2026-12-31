/**
 * Docusaurus 기본 BlogLayout을 복사해, 업데이트 내역 화면의 틀을 홈·문서 화면과 같게 바꿨습니다.
 * 왼쪽 메뉴가 화면 왼쪽 끝에 붙고, 폭과 배경색이 홈 왼쪽 메뉴와 같습니다.
 * 원본: @docusaurus/theme-classic/lib/theme/BlogLayout
 */
import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import BlogSidebar from '@theme/BlogSidebar';
import styles from './styles.module.css';

export default function BlogLayout(props) {
  const { sidebar, toc, children, ...layoutProps } = props;
  return (
    <Layout {...layoutProps}>
      <div className={styles.shell}>
        <BlogSidebar sidebar={sidebar} />
        <div className={styles.content}>
          <div className='row'>
            <main className={clsx('col', toc && 'col--9')}>{children}</main>
            {toc && <div className='col col--3'>{toc}</div>}
          </div>
        </div>
      </div>
    </Layout>
  );
}
