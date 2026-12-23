import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {
  useDocById,
  findFirstSidebarItemLink,
} from '@docusaurus/plugin-content-docs/client';
import {usePluralForm} from '@docusaurus/theme-common';
import isInternalUrl from '@docusaurus/isInternalUrl';
import {translate} from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

function useCategoryItemsPlural() {
  const {selectMessage} = usePluralForm();
  return (count) =>
    selectMessage(
      count,
      translate(
        {
          id: 'theme.docs.DocCard.categoryDescription.plurals',
        },
        {count},
      ),
    );
}

function MoreIcon() {
  return (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="css-l1p2hr" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0V0z"></path><path d="M19 15l-6 6-1.42-1.42L15.17 16H4V4h2v10h9.17l-3.59-3.58L13 9l6 6z"></path></svg>
  )
}

function renderSubItems(items, parentLink, renderAll) {
  let subItems;
  if (renderAll) {
    subItems = items;
  } else {
    subItems = items.slice(0, 3); // 최대 3개 항목만 렌더링
  }
  return (
    <ul className={styles.ovSubitems}>
      {subItems.map((subItem) => { // 최대 3개 항목만 렌더링
        const subItemHref = findFirstSidebarItemLink(subItem);
        const isInternal = isInternalUrl(subItemHref);
        return (
          <li key={subItem.label} className={styles.ovSubitem}>
            <Link
              className={clsx(
                styles.overviewLink,
                isInternal && styles.overviewLinkInternal,
              )}
              to={subItemHref}>
              {subItem.label}
            </Link>
          </li>
        );
      })}
      {renderAll === false && (
        <Link className={styles.ovMoreitems} to={parentLink}>
          <MoreIcon /> {useCategoryItemsPlural()(items.length)}
        </Link>
      )}
    </ul>
  );
}

function OverviewLink({item, renderAll}) {
  const {siteConfig} = useDocusaurusContext();
  const href = findFirstSidebarItemLink(item);

  if (item.type === 'html') {
    return null;
  }
  // 릴리스 관련 항목은 렌더링하지 않음
  if (item.label?.toLowerCase().includes('릴리스') || item.label?.toLowerCase().includes('release') || item.label?.toLowerCase().includes('リリースノート') || item.label?.toLowerCase().includes('notas de la versión') || item.label?.toLowerCase().includes('notes de version')) {
    return null;
  }

  const docId = item.href?.replace(siteConfig.baseUrl, '') ?? item.docId;
  const doc = useDocById(docId);
  const docStyle = docId?.replace(/platform\/(biostar_x|biostar_air)\//, '');

  // 공통 헤딩 콘텐츠
  const headingContent = (
    <>
      <span className={clsx(styles.Heading, docStyle)}>{item.label}</span>
      {item.type === 'category' ? (
        <>
          <span className={styles.linkarrow}>→</span>
          <span className={styles.subItemslength}>
            {useCategoryItemsPlural()(item.items?.length || 0)}
          </span>
        </>
      ) : (
        <span className={styles.linkarrow}>
          → {translate({
              id: 'theme.docs.overview.viewContent',
              message: "둘러보기"
            })}
        </span>
      )}
    </>
  );

  return (
    <section className={styles.ovItem}>
      <article className={clsx('margin-bottom--lg')}>
        <Heading as='h2' className={styles.ovHeading}>
          {item.href ? (
            <Link to={item.href}>{headingContent}</Link>
          ) : (
            <span>{headingContent}</span>
          )}
        </Heading>
        
        {item.type === 'category' ? (
          <div className={styles.griddesc}>
            {doc?.description && (
                <p dangerouslySetInnerHTML={{__html: doc.description}} />
            )}
            {item.items && renderSubItems(item.items, item.href, renderAll)}
          </div>
        ) : (
          <div className={styles.desc}>
            {doc?.description && (
              <p dangerouslySetInnerHTML={{__html: doc.description.replace(/Release(\d\d)/g, 'Release $1')}} />
            )}
          </div>
        )}
      </article>
    </section>
  );
}

export default function OverviewItem({item, renderAll}) {
  // console.log('222', renderAll);
  return <OverviewLink item={item} renderAll={renderAll} />;
}