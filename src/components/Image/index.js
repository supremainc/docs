import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import MDXContents from '@theme-original/MDXContent';
import clsx from 'clsx';
import { translate } from '@docusaurus/Translate';

export default function Image({src, alt, className, alone, caption, ico, width, height, usemap}) {
    const { i18n: {currentLocale}, siteConfig } = useDocusaurusContext();
    const isPreview = siteConfig.customFields.context === 'preview';
    const isDev = process.env.NODE_ENV === 'development';
    
    const { withBaseUrl } = useBaseUrlUtils();

    // Generate image URL based on environment
    const baseUrl = 'https://supremadocs.blob.core.windows.net';
    const resolveImageUrl = (path) => {
        if (isDev) {
            return withBaseUrl(path);
        } else if (isPreview) {
            // preview 빌드는 로케일마다 baseUrl이 /docs/<locale>/로 스코프되어
            // withBaseUrl을 그대로 쓰면 static/img 전체가 로케일 수만큼 빌드 결과물에
            // 복제된다. 로케일 세그먼트를 제거한 공용 루트 경로로 고정해 중복을 막는다.
            const rootBaseUrl = currentLocale === 'ko'
                ? siteConfig.baseUrl
                : siteConfig.baseUrl.replace(new RegExp(`${currentLocale}/$`), '');
            return rootBaseUrl.replace(/\/$/, '') + path;
        } else {
            // 운영 배포에서는 build/img를 올리지 않으므로 이미지는 Blob에서만 제공된다.
            return `${baseUrl}${path}`;
        }
    };

    const localizedSrc = currentLocale === 'ko' || alone ?
        src :
        src.replace('/img/', `/img/en/`);
    const imagePath = resolveImageUrl(localizedSrc);

    // 대체 이미지도 원본 이미지와 같은 위치(운영: Blob)에서 불러온다.
    // 사이트 도메인 경로(/<locale>/img/...)는 운영에 없어서 404가 난다.
    const errTarget = resolveImageUrl('/img/default-placeholder-image.webp');

    // Handle image loading errors
    function onError(e) {
        const img = e.currentTarget;
        // 대체 이미지까지 실패하면 다시 바꾸지 않는다.
        // 이 확인이 없으면 onError가 끝없이 반복되어 같은 이미지를 계속 요청한다.
        if (img.dataset.fallback) return;
        img.dataset.fallback = 'true';
        img.src = errTarget;
    }

    // width/height는 remark-image-size 플러그인이 빌드 타임에 이미 주입해준다
    // (직접 넘긴 경우는 그 값 우선). 하나만 전달된 경우 다른 하나는 auto로 설정.
    const imageProps = {
        loading: "lazy",
        decoding: "async",
        src: imagePath,
        alt: alt,
        onError: onError,
        width: width || 'auto',
        height: height || 'auto',
        usemap: usemap
    };

    if (ico) {
        return (
            <img
                {...imageProps}
                className={clsx('ico', className)}
            />
        );
    } else {
        return (
            <MDXContents>
                {caption ? 
                    <figure>
                        <img
                            {...imageProps}
                            className={clsx('img', className)}
                        />
                        <figcaption>
                            {caption === true ? 
                                translate({
                                    id: 'theme.figureCaption.desc',
                                    message: '위 이미지는 예시 화면입니다. 실제 화면과 다를 수 있습니다.'
                                }) : caption
                            }
                        </figcaption>
                    </figure>
                    :<p className='hasimg'>
                        <img
                            {...imageProps}
                            className={className}
                        />
                    </p>
                    }
            </MDXContents>
        );
    }
}