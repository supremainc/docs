import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
// 각 로케일에 맞는 glossary 파일을 정적으로 import
import glossary_ko from '@site/i18n/ko/glossary.json';
import glossary_en from '@site/i18n/en/glossary.json';
import glossary_es from '@site/i18n/es/glossary.json';
import glossary_ja from '@site/i18n/ja/glossary.json';
import glossary_fr from '@site/i18n/fr/glossary.json';

const glossaryMap = {
  ko: glossary_ko,
  en: glossary_en,
  es: glossary_es,
  ja: glossary_ja,
  fr: glossary_fr,
};

export function Glossary({ termid }) {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();

  // 현재 로케일에 맞는 glossary 객체 가져오기, 기본값은 영어
  const glossary = glossaryMap[currentLocale] || glossary_en;

  const term = glossary[termid];
  if (!term) {
    return <div>Term not found</div>;
  }

  const { name, description } = term;
  return (
    <p>
      <b>{name}</b>: <span dangerouslySetInnerHTML={{ __html: description }} />
    </p>
  );
}

export function GlossaryAll() {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();

  const glossary = glossaryMap[currentLocale] || glossary_en;
  const brokenLinks = useBrokenLinks();

  // 모든 glossary 용어 앵커 등록
  Object.keys(glossary).forEach((key) => {
    brokenLinks.collectAnchor(key);
  });

  // glossary 객체를 key와 value를 포함한 배열로 변환 후 정렬
  const sortedEntries = Object.entries(glossary).sort(([, a], [, b]) =>
    a.name.localeCompare(b.name, currentLocale)
  );

  return (
    <dl>
      {sortedEntries.map(([key, term]) => (
        <React.Fragment key={key}>
          <dt id={key}>
            {term.name} 
            <Link
                className="hash-link"
                to={`#${key}`}>
                &#8203;
            </Link>
          </dt>
          <dd dangerouslySetInnerHTML={{ __html: term.description }} />
        </React.Fragment>
      ))}
    </dl>
  );
}