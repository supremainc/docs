import { useMemo } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { translate } from '@docusaurus/Translate';

/**
 * 슈프리마 제품 목록(카탈로그)
 *
 * 홈의 왼쪽 메뉴, 제품 디렉터리 페이지, 기존 제품 카드(ExternalLinkCard)가
 * 모두 이 목록 하나를 함께 씁니다. 제품을 추가하거나 설명을 바꿀 때는 이 파일만 고치세요.
 *
 * - key: 제품 고유 이름 (영문 소문자)
 * - title: 제품명
 * - url: 제품 문서 첫 페이지 경로
 * - logo: 제품 로고 (light: 밝은 화면용, dark: 어두운 화면용, height: 표시 높이 px). 있으면 제품 디렉터리 카드에서 제품명 대신 로고를 보여 줌
 * - img: 제품 이미지 (없으면 생략 → 제품 디렉터리 카드에 이미지 칸이 나타나지 않음)
 * - desc: 한 줄 설명 (translate id로 번역됨)
 * - tags: 특징 태그. 제품 디렉터리의 '인증 방식' 필터는 Face, Fingerprint, QR/Barcode 태그를 사용합니다.
 */

export function useProductCatalog() {
  const { i18n: { currentLocale } } = useDocusaurusContext();

  return useMemo(() => {
    const platform = [
      {
        key: 'biostar_x',
        logo: { light: '/img/logo/platform-biostar-x.svg', dark: '/img/logo/platform-biostar-x-dark.svg', height: 30 },
        title: 'BioStar X',
        url: '/platform/biostar_x/',
        desc: translate({ id: 'catalog.platform.biostarx.desc', message: '영상 관제(VMS)와 생체인식 출입통제를 통합한 보안 플랫폼' }),
      },
      {
        key: 'biostar_x_mobile',
        title: 'BioStar X Mobile',
        url: '/platform/biostar_x_mobile/',
        desc: translate({ id: 'catalog.platform.biostarxmobile.desc', message: 'BioStar X를 모바일에서 관리하는 앱' }),
      },
      {
        key: 'biostar_air',
        logo: { light: '/img/logo/platform-biostar-air.svg', dark: '/img/logo/platform-biostar-air-dark.svg', height: 22 },
        title: 'BioStar Air',
        url: '/platform/biostar_air/',
        desc: translate({ id: 'catalog.platform.biostarair.desc', message: '바이오메트릭 장치를 클라우드와 연결하는 출입 통제 솔루션' }),
      },
      {
        key: 'clue',
        logo: { light: '/img/logo/platform-clue.svg', dark: '/img/logo/platform-clue-dark.svg', height: 20 },
        title: 'CLUe',
        url: '/platform/clue/',
        desc: translate({ id: 'catalog.platform.clue.desc', message: '클라우드 출입인증 매니지드 서비스' }),
      },
    ];

    const aiCamera = [
      {
        key: 'vionyx',
        title: 'ViOnyx',
        url: '/device/vionyx/',
        img: require('@site/static/img/camera/product-vionyx.webp').default,
        height: '60px',
        desc: translate({ id: 'externalLinks.ViOnyx.desc', message: 'AI 기반 지능형 영상 분석 카메라' }),
        tags: ['AI', 'Face', 'Fisheye', 'Re-ID', 'Walk-through'],
      },
      {
        key: 'vionyx_webserver',
        title: 'ViOnyx Web Server',
        url: '/device/vionyx_webserver/',
        desc: translate({ id: 'catalog.device.vionyxwebserver.desc', message: 'ViOnyx 카메라에 내장된 웹 기반 관리 서버' }),
        tags: [],
      },
    ];

    const biometric = [
      { key: 'biostation_3_max', title: 'BioStation 3 Max', url: '/device/biostation_3_max/', img: require('@site/static/img/cover/biostation3max.webp').default,
        desc: translate({ id: 'externalLinks.BioStation3Max.desc', message: 'AI 기반 얼굴/지문 멀티인증 단말기' }),
        tags: ['AI', 'Face', 'Fingerprint', 'RTSP', 'Touch Screen', 'QR/Barcode'] },
      { key: 'bioentry_w3', title: 'BioEntry W3', url: '/device/bioentry_w3/', img: require('@site/static/img/cover/bioentryw3.webp').default,
        desc: translate({ id: 'externalLinks.BioEntryW3.desc', message: 'Simple, Durable, Secure<br/>AI 기반 얼굴인증 디바이스' }),
        tags: ['AI', 'Face', 'RTSP'] },
      { key: 'biostation_2a', title: 'BioStation 2a', url: '/device/biostation_2a/', img: require('@site/static/img/cover/biostaion2a.webp').default,
        desc: translate({ id: 'externalLinks.BioStation2a.desc', message: 'AI 프로세서의 놀라운 지문 인식 성능' }),
        tags: ['AI', 'Fingerprint'] },
      { key: 'biostation_3', title: 'BioStation 3', url: '/device/biostation_3/', img: require('@site/static/img/cover/biostation3.webp').default,
        desc: translate({ id: 'externalLinks.BioStation3.desc', message: '차세대 출입통제 솔루션' }),
        tags: ['AI', 'Face', 'RTSP', 'Touch Screen', 'QR/Barcode'] },
      { key: 'facestation_f2', title: 'FaceStation F2', url: '/device/facestation_f2/', img: require('@site/static/img/cover/facestationf2.webp').default,
        desc: translate({ id: 'externalLinks.FaceStationF2.desc', message: '퓨전 얼굴인증 장치' }),
        tags: ['Fusion Matching', 'Face', 'Fingerprint', 'Touch Screen'] },
      { key: 'facestation_2', title: 'FaceStation 2', url: '/device/facestation_2/', img: require('@site/static/img/cover/facestation2.webp').default,
        desc: translate({ id: 'externalLinks.FaceStation2.desc', message: '얼굴 인증 출입근태 단말기' }),
        tags: ['Face', 'Touch Screen'] },
      { key: 'biolite_n2', title: 'BioLite N2', url: '/device/biolite_n2/', img: require('@site/static/img/cover/bioliten2.webp').default,
        desc: translate({ id: 'externalLinks.BioLiteN2.desc', message: '옥외형 지문 인식 출입·근태 장치' }),
        tags: ['Fingerprint'] },
      { key: 'bioentry_w2', title: 'BioEntry W2', url: '/device/bioentry_w2/', img: require('@site/static/img/cover/bioentryw2.webp').default,
        desc: translate({ id: 'externalLinks.BioentryW2.desc', message: '옥외형 지문인식 출입통제 단말기' }),
        tags: ['Fingerprint'] },
      { key: 'bioentry_p2', title: 'BioEntry P2', url: '/device/bioentry_p2/', img: require('@site/static/img/cover/bioentryp2.webp').default,
        desc: translate({ id: 'externalLinks.BioentryP2.desc', message: '콤팩트 지문인식 단말기' }),
        tags: ['Fingerprint'] },
      { key: 'bioentry_r2', title: 'BioEntry R2', url: '/device/bioentry_r2/', img: require('@site/static/img/cover/bioentryr2.webp').default,
        desc: translate({ id: 'externalLinks.BioentryR2.desc', message: '콤팩트 지문인식 리더' }),
        tags: ['Fingerprint', 'Reader'] },
      { key: 'xstation_2', title: 'X-Station 2', url: '/device/xstation_2/', img: require('@site/static/img/cover/xstation2-oapb.webp').default,
        desc: translate({ id: 'externalLinks.XStation2.desc', message: '차세대 모바일 출입인증 단말기' }),
        tags: ['Fingerprint', 'Touch Screen', 'QR/Barcode'] },
    ];

    const rfMobile = [
      { key: 'xpass_q2', title: 'XPass Q2', url: '/device/xpass_q2/', img: require('@site/static/img/cover/xpassq2.webp').default,
        desc: translate({ id: 'externalLinks.XPassQ2.desc', message: '카드 및 QR/바코드 인증 지원 출입 통제 장치' }),
        tags: ['Card', 'QR/Barcode'] },
      { key: 'xpass_2', title: 'XPass 2', url: '/device/xpass_2/', img: require('@site/static/img/cover/xpass2.webp').default,
        desc: translate({ id: 'externalLinks.XPass2.desc', message: '옥외형 콤팩트 RFID 장치' }),
        tags: ['RFID'] },
      { key: 'xpass_d2', title: 'XPass D2', url: '/device/xpass_d2/', img: require('@site/static/img/cover/xpassd2.webp').default,
        desc: translate({ id: 'externalLinks.XPassD2.desc', message: '옥외형 콤팩트 RFID 리더' }),
        tags: ['RFID', 'Reader'] },
      { key: 'xpass_s2', title: 'XPass S2', url: '/device/xpass_s2/', img: require('@site/static/img/cover/xpasss2.webp').default,
        desc: translate({ id: 'externalLinks.XPassS2.desc', message: 'IP RFID 출입통제 단말기' }),
        tags: ['RFID'] },
    ];

    const controller = [
      { key: 'corestation_20', title: 'CoreStation 20', url: '/device/corestation_20/', img: require('@site/static/img/cover/corestation20.webp').default,
        desc: translate({ id: 'externalLinks.CoreStation20.desc', message: '강력한 보안, 유연한 확장성' }),
        tags: ['ACU', '2 Door'] },
      { key: 'corestation_40', title: 'CoreStation', url: '/device/corestation_40/', img: require('@site/static/img/cover/corestation.webp').default,
        desc: translate({ id: 'externalLinks.CoreStation.desc', message: '지능형 바이오인식 컨트롤러' }),
        tags: ['ACU'] },
      { key: 'enclosure', title: 'Enclosure', url: '/device/enclosure/', img: require('@site/static/img/cover/encr10.webp').default,
        desc: translate({ id: 'externalLinks.CoreStationEnclosure.desc', message: 'CoreStation 전용 함체' }),
        tags: ['Protection', 'for CoreStation'] },
    ];

    const peripheral = [
      { key: 'doorinterface', title: 'Door Interface', url: '/device/doorinterface/', img: require('@site/static/img/cover/doorinterface.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.di24.desc', message: '확장 가능한 제어, 끊김 없는 출입' }),
        tags: ['2 Door', '4 Reader'] },
      { key: 'inputmodule', title: 'Input Module', url: '/device/inputmodule/', img: require('@site/static/img/cover/inputmodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.im120.desc', message: '다중 입력 확장 모듈' }),
        tags: ['Input Extension'] },
      { key: 'outputmodule', title: 'Output Module', url: '/device/outputmodule/', img: require('@site/static/img/cover/outputmodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.om120.desc', message: '다중 출력 제어 모듈' }),
        tags: ['Output Extension', 'Elevator Control'] },
      { key: 'doormodule', title: 'Door Module', url: '/device/doormodule/', img: require('@site/static/img/cover/doormodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.dm20.desc', message: '다중 출입문 보안 I/O 모듈' }),
        tags: ['Door Control', 'I/O Module'] },
      { key: 'securemodule', title: 'Secure I/O 2', url: '/device/securemodule/', img: require('@site/static/img/cover/securemodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.sio2.desc', message: '출입문 보안 컨트롤 모듈' }),
        tags: ['Door Control', 'Relay'] },
      { key: 'extendedmodule', title: 'Extended Module', url: '/device/extendedmodule/', img: require('@site/static/img/cover/extendedmodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.extendedmodule.desc', message: '확장형 통신 및 보안 모듈' }),
        tags: ['Extension', 'SAM'] },
      { key: 'extendedmodule_sc', title: 'Extended Module-SC', url: '/device/extendedmodule_sc/', img: require('@site/static/img/cover/extendedmodule-sc.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.extendedmodule.desc', message: '확장형 통신 및 보안 모듈' }),
        tags: ['Extension'] },
    ];

    return { platform, aiCamera, biometric, rfMobile, controller, peripheral };
  }, [currentLocale]);
}

/** 장치 분류 순서와 이름. 왼쪽 메뉴와 제품 디렉터리가 같은 순서를 씁니다. */
export function useDeviceCategories() {
  const catalog = useProductCatalog();
  return useMemo(() => [
    { key: 'aiCamera', label: translate({ id: 'catalog.category.aiCamera', message: 'AI 카메라' }), items: catalog.aiCamera },
    { key: 'biometric', label: translate({ id: 'catalog.category.biometric', message: '바이오인식' }), items: catalog.biometric },
    { key: 'rfMobile', label: translate({ id: 'catalog.category.rfMobile', message: 'RF·모바일' }), items: catalog.rfMobile },
    { key: 'controller', label: translate({ id: 'catalog.category.controller', message: '지능형 컨트롤러' }), items: catalog.controller },
    { key: 'peripheral', label: translate({ id: 'catalog.category.peripheral', message: '주변 장치' }), items: catalog.peripheral },
  ], [catalog]);
}
