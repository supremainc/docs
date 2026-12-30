import { useCallback } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';

const BLOB_URL = 'https://supremadocs.blob.core.windows.net';

/**
 * static/img 이미지의 실제 주소를 만듭니다. Image 컴포넌트(src/components/Image)와 같은 규칙입니다.
 * - 로컬(yarn start): 사이트 안의 /img
 * - preview 배포: 언어별 img 폴더를 지우므로 언어 경로를 뺀 공용 /img
 * - 운영 배포: build/img를 올리지 않으므로 Blob 저장소
 *
 * 사용법: const staticImage = useStaticImage(); staticImage('/img/logo/example.svg')
 */
export default function useStaticImage() {
  const { siteConfig, i18n: { currentLocale, defaultLocale } } = useDocusaurusContext();
  const { withBaseUrl } = useBaseUrlUtils();
  const { baseUrl } = siteConfig;
  const isPreview = siteConfig.customFields.context === 'preview';

  return useCallback((path) => {
    if (process.env.NODE_ENV === 'development') return withBaseUrl(path);
    if (!isPreview) return `${BLOB_URL}${path}`;
    const root = currentLocale === defaultLocale ? baseUrl : baseUrl.replace(new RegExp(`${currentLocale}/$`), '');
    return root.replace(/\/$/, '') + path;
  }, [baseUrl, currentLocale, defaultLocale, isPreview, withBaseUrl]);
}
