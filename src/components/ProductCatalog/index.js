import { useCallback, useMemo } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { translate } from '@docusaurus/Translate';
import { useAllDocsData } from '@docusaurus/plugin-content-docs/client';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';

/*
 * 이 사이트 빌드에 실제로 있는 문서인지 확인합니다.
 * onlyIfDoc: true인 항목은 문서가 있을 때만 메뉴·제품 디렉터리에 나옵니다.
 * (예: preview에만 있거나 main 빌드에서 제외된 문서. main에 문서가 들어오면 자동으로 나타남)
 */
const normPath = (p) => p.replace(/\/+$/, '');
export function useDocExists() {
  const allDocs = useAllDocsData();
  const { withBaseUrl } = useBaseUrlUtils();
  const paths = useMemo(() => {
    const set = new Set();
    Object.values(allDocs).forEach((plugin) =>
      plugin.versions.forEach((v) => v.docs.forEach((d) => set.add(normPath(d.path)))),
    );
    return set;
  }, [allDocs]);
  return useCallback((url) => paths.has(normPath(withBaseUrl(url))), [paths, withBaseUrl]);
}

/**
 * 슈프리마 제품 목록(카탈로그)
 *
 * 홈의 왼쪽 메뉴, 제품 디렉터리 페이지, 기존 제품 카드(ExternalLinkCard)가
 * 모두 이 목록 하나를 함께 씁니다. 제품을 추가하거나 설명을 바꿀 때는 이 파일만 고치세요.
 *
 * - key: 제품 고유 이름 (영문 소문자)
 * - title: 제품명
 * - url: 제품 문서 첫 페이지 경로
 * - logo: 제품 로고 (light: 밝은 화면용, dark: 어두운 화면용, height: 표시 높이 px, suffix: 로고 뒤에 붙일 글자). 있으면 제품 디렉터리 카드에서 제품명 대신 로고를 보여 줌
 * - photo: 제품 디렉터리 카드용 정면 사진(배경 투명, static/img/directory). 있으면 img 대신 쓰고 제품 전체가 보이게 표시
 * - photoScale: 사진 크기 비율(예: 0.7 = 70%). 실제 제품 크기 차이를 보여 줄 때 사용, 없으면 1
 * - img: 제품 이미지 (없으면 생략 → 제품 디렉터리 카드에 이미지 칸이 나타나지 않음)
 * - desc: 한 줄 설명 (translate id로 번역됨)
 * - tags: 특징 태그. 제품 디렉터리의 '인증 방식' 필터는 Face, Fingerprint, QR/Barcode 태그를 사용합니다.
 */

export function useProductCatalog() {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const docExists = useDocExists();

  return useMemo(() => {
    const platform = [
      {
        key: 'biostar_x',
        logo: { light: '/img/logo/platform-biostar-x.svg', dark: '/img/logo/platform-biostar-x-dark.svg', height: 36 },
        title: 'BioStar X',
        url: '/platform/biostar_x/',
        desc: translate({ id: 'catalog.platform.biostarx.desc', message: '영상 관제(VMS)와 생체인식 출입통제를 통합한 보안 플랫폼' }),
      },
      {
        key: 'biostar_x_mobile',
        logo: { light: '/img/logo/platform-biostar-x.svg', dark: '/img/logo/platform-biostar-x-dark.svg', height: 36, suffix: 'Mobile' },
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
      // BioStar 2: How-to Articles의 'BioStar 2 기술 자료' 문서로 연결 (문서가 있을 때만 표시)
      {
        key: 'biostar_2',
        title: 'BioStar 2',
        url: '/how-to/bs2_technical_resources/',
        onlyIfDoc: true,
        desc: translate({ id: 'catalog.platform.biostar2.desc', message: 'BioStar 2 기능별 사용 방법과 기술 자료' }),
      },
    ];

    const aiCamera = [
      {
        key: 'vionyx',
        title: 'ViOnyx',
        url: '/device/vionyx/',
        photo: require('@site/static/img/directory/vionyx.webp').default, img: require('@site/static/img/camera/product-vionyx.webp').default,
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
      { key: 'biostation_3_max', title: 'BioStation 3 Max', url: '/device/biostation_3_max/', photo: require('@site/static/img/directory/biostation_3_max.webp').default, img: require('@site/static/img/cover/biostation3max.webp').default,
        desc: translate({ id: 'externalLinks.BioStation3Max.desc', message: 'AI 기반 얼굴/지문 멀티인증 단말기' }),
        tags: ['AI', 'Face', 'Fingerprint', 'RTSP', 'Touch Screen', 'QR/Barcode'] },
      { key: 'bioentry_w3', title: 'BioEntry W3', url: '/device/bioentry_w3/', photo: require('@site/static/img/directory/bioentry_w3.webp').default, img: require('@site/static/img/cover/bioentryw3.webp').default,
        desc: translate({ id: 'externalLinks.BioEntryW3.desc', message: 'Simple, Durable, Secure<br/>AI 기반 얼굴인증 디바이스' }),
        tags: ['AI', 'Face', 'RTSP'] },
      { key: 'biostation_2a', title: 'BioStation 2a', url: '/device/biostation_2a/', photo: require('@site/static/img/directory/biostation_2a.webp').default, img: require('@site/static/img/cover/biostaion2a.webp').default,
        desc: translate({ id: 'externalLinks.BioStation2a.desc', message: 'AI 프로세서의 놀라운 지문 인식 성능' }),
        tags: ['AI', 'Fingerprint'] },
      { key: 'biostation_3', title: 'BioStation 3', url: '/device/biostation_3/', photo: require('@site/static/img/directory/biostation_3.webp').default, img: require('@site/static/img/cover/biostation3.webp').default,
        desc: translate({ id: 'externalLinks.BioStation3.desc', message: '차세대 출입통제 솔루션' }),
        tags: ['AI', 'Face', 'RTSP', 'Touch Screen', 'QR/Barcode'] },
      { key: 'biostation_3_clue', title: 'BioStation 3 (CLUe)', url: '/device/biostation_3_clue/', photo: require('@site/static/img/directory/biostation_3.webp').default, img: require('@site/static/img/cover/biostation3.webp').default,
        desc: translate({ id: 'externalLinks.BioStation3.desc', message: '차세대 출입통제 솔루션' }),
        tags: ['AI', 'Face', 'RTSP', 'Touch Screen', 'QR/Barcode'] },
      { key: 'facestation_f2', title: 'FaceStation F2', url: '/device/facestation_f2/', photo: require('@site/static/img/directory/facestation_f2.webp').default, img: require('@site/static/img/cover/facestationf2.webp').default,
        desc: translate({ id: 'externalLinks.FaceStationF2.desc', message: '퓨전 얼굴인증 장치' }),
        tags: ['Fusion Matching', 'Face', 'Fingerprint', 'Touch Screen'] },
      { key: 'facestation_2', title: 'FaceStation 2', url: '/device/facestation_2/', photo: require('@site/static/img/directory/facestation_2.webp').default, img: require('@site/static/img/cover/facestation2.webp').default,
        desc: translate({ id: 'externalLinks.FaceStation2.desc', message: '얼굴 인증 출입근태 단말기' }),
        tags: ['Face', 'Touch Screen'] },
      { key: 'biolite_n2', title: 'BioLite N2', url: '/device/biolite_n2/', photo: require('@site/static/img/directory/biolite_n2.webp').default, img: require('@site/static/img/cover/bioliten2.webp').default,
        desc: translate({ id: 'externalLinks.BioLiteN2.desc', message: '옥외형 지문 인식 출입·근태 장치' }),
        tags: ['Fingerprint'] },
      { key: 'biolite_n2_clue', title: 'BioLite N2 (CLUe)', url: '/device/biolite_n2_clue/', photo: require('@site/static/img/directory/biolite_n2.webp').default, img: require('@site/static/img/cover/bioliten2.webp').default,
        desc: translate({ id: 'externalLinks.BioLiteN2.desc', message: '옥외형 지문 인식 출입·근태 장치' }),
        tags: ['Fingerprint'] },
      { key: 'bioentry_w2', title: 'BioEntry W2', url: '/device/bioentry_w2/', photo: require('@site/static/img/directory/bioentry_w2.webp').default, img: require('@site/static/img/cover/bioentryw2.webp').default,
        desc: translate({ id: 'externalLinks.BioentryW2.desc', message: '옥외형 지문인식 출입통제 단말기' }),
        tags: ['Fingerprint'] },
      { key: 'bioentry_p2', title: 'BioEntry P2', url: '/device/bioentry_p2/', photo: require('@site/static/img/directory/bioentry_p2_r2.webp').default, img: require('@site/static/img/cover/bioentryp2.webp').default,
        desc: translate({ id: 'externalLinks.BioentryP2.desc', message: '콤팩트 지문인식 단말기' }),
        tags: ['Fingerprint'] },
      { key: 'bioentry_r2', title: 'BioEntry R2', url: '/device/bioentry_r2/', photo: require('@site/static/img/directory/bioentry_p2_r2.webp').default, img: require('@site/static/img/cover/bioentryr2.webp').default,
        desc: translate({ id: 'externalLinks.BioentryR2.desc', message: '콤팩트 지문인식 리더' }),
        tags: ['Fingerprint', 'Reader'] },
      { key: 'xstation_2', title: 'X-Station 2', url: '/device/xstation_2/', photo: require('@site/static/img/directory/xstation_2.webp').default, img: require('@site/static/img/cover/xstation2-oapb.webp').default,
        desc: translate({ id: 'externalLinks.XStation2.desc', message: '차세대 모바일 출입인증 단말기' }),
        tags: ['Fingerprint', 'Touch Screen', 'QR/Barcode'] },
      { key: 'xstation_2_clue', title: 'X-Station 2 (CLUe)', url: '/device/xstation_2_clue/', photo: require('@site/static/img/directory/xstation_2.webp').default, img: require('@site/static/img/cover/xstation2-oapb.webp').default,
        desc: translate({ id: 'externalLinks.XStation2.desc', message: '차세대 모바일 출입인증 단말기' }),
        tags: ['Fingerprint', 'Touch Screen', 'QR/Barcode'] },
    ];

    const rfMobile = [
      { key: 'xpass_q2', title: 'XPass Q2', url: '/device/xpass_q2/', photo: require('@site/static/img/directory/xpass_q2.webp').default, img: require('@site/static/img/cover/xpassq2.webp').default,
        desc: translate({ id: 'externalLinks.XPassQ2.desc', message: '카드 및 QR/바코드 인증 지원 출입 통제 장치' }),
        tags: ['Card', 'QR/Barcode'] },
      { key: 'xpass_2', title: 'XPass 2', url: '/device/xpass_2/', photo: require('@site/static/img/directory/xpass_2_d2.webp').default, img: require('@site/static/img/cover/xpass2.webp').default,
        desc: translate({ id: 'externalLinks.XPass2.desc', message: '옥외형 콤팩트 RFID 장치' }),
        tags: ['RFID'] },
      // XPass 2a: XPass 2와 같은 폼 팩터(멀리언·갱 박스·키패드)라 사진과 설명을 함께 씀. 문서가 있을 때만 표시
      { key: 'xpass_2a', title: 'XPass 2a', url: '/device/xpass_2a/', onlyIfDoc: true, photo: require('@site/static/img/directory/xpass_2_d2.webp').default, img: require('@site/static/img/cover/xpass2.webp').default,
        desc: translate({ id: 'externalLinks.XPass2.desc', message: '옥외형 콤팩트 RFID 장치' }),
        tags: ['RFID'] },
      { key: 'xpass_d2', title: 'XPass D2', url: '/device/xpass_d2/', photo: require('@site/static/img/directory/xpass_2_d2.webp').default, img: require('@site/static/img/cover/xpassd2.webp').default,
        desc: translate({ id: 'externalLinks.XPassD2.desc', message: '옥외형 콤팩트 RFID 리더' }),
        tags: ['RFID', 'Reader'] },
      { key: 'xpass_s2', title: 'XPass S2', url: '/device/xpass_s2/', photo: require('@site/static/img/directory/xpass_s2.webp').default, img: require('@site/static/img/cover/xpasss2.webp').default,
        desc: translate({ id: 'externalLinks.XPassS2.desc', message: 'IP RFID 출입통제 단말기' }),
        tags: ['RFID'] },
    ];

    const controller = [
      { key: 'corestation_20', title: 'CoreStation 20', url: '/device/corestation_20/', photo: require('@site/static/img/directory/corestation_20.webp').default, img: require('@site/static/img/cover/corestation20.webp').default,
        desc: translate({ id: 'externalLinks.CoreStation20.desc', message: '강력한 보안, 유연한 확장성' }),
        tags: ['ACU', '2 Door'] },
      { key: 'corestation_40', title: 'CoreStation', url: '/device/corestation_40/', photo: require('@site/static/img/directory/corestation_40.webp').default, img: require('@site/static/img/cover/corestation.webp').default,
        desc: translate({ id: 'externalLinks.CoreStation.desc', message: '지능형 바이오인식 컨트롤러' }),
        tags: ['ACU'] },
      { key: 'enclosure', title: 'Enclosure', url: '/device/enclosure/', photo: require('@site/static/img/directory/enclosure.webp').default, img: require('@site/static/img/cover/encr10.webp').default,
        desc: translate({ id: 'externalLinks.CoreStationEnclosure.desc', message: 'CoreStation 전용 함체' }),
        tags: ['Protection', 'for CoreStation'] },
    ];

    const peripheral = [
      { key: 'doorinterface', title: 'Door Interface', url: '/device/doorinterface/', photo: require('@site/static/img/directory/doorinterface.webp').default, img: require('@site/static/img/cover/doorinterface.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.di24.desc', message: '확장 가능한 제어, 끊김 없는 출입' }),
        tags: ['2 Door', '4 Reader'] },
      { key: 'inputmodule', title: 'Input Module', url: '/device/inputmodule/', photo: require('@site/static/img/directory/inputmodule.webp').default, img: require('@site/static/img/cover/inputmodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.im120.desc', message: '다중 입력 확장 모듈' }),
        tags: ['Input Extension'] },
      { key: 'outputmodule', title: 'Output Module', url: '/device/outputmodule/', photo: require('@site/static/img/directory/outputmodule.webp').default, img: require('@site/static/img/cover/outputmodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.om120.desc', message: '다중 출력 제어 모듈' }),
        tags: ['Output Extension', 'Elevator Control'] },
      { key: 'doormodule', title: 'Door Module', url: '/device/doormodule/', photo: require('@site/static/img/directory/doormodule.webp').default, img: require('@site/static/img/cover/doormodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.dm20.desc', message: '다중 출입문 보안 I/O 모듈' }),
        tags: ['Door Control', 'I/O Module'] },
      { key: 'securemodule', title: 'Secure I/O 2', url: '/device/securemodule/', photo: require('@site/static/img/directory/securemodule.webp').default, img: require('@site/static/img/cover/securemodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.sio2.desc', message: '출입문 보안 컨트롤 모듈' }),
        tags: ['Door Control', 'Relay'] },
      { key: 'extendedmodule', title: 'Extended Module', url: '/device/extendedmodule/', photo: require('@site/static/img/directory/extendedmodule.webp').default, img: require('@site/static/img/cover/extendedmodule.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.extendedmodule.desc', message: '확장형 통신 및 보안 모듈' }),
        tags: ['Extension', 'SAM'] },
      { key: 'extendedmodule_sc', title: 'Extended Module-SC', url: '/device/extendedmodule_sc/', photo: require('@site/static/img/directory/extendedmodule_sc.webp').default, img: require('@site/static/img/cover/extendedmodule-sc.webp').default,
        desc: translate({ id: 'externalLinks.peripheral.extendedmodule.desc', message: '확장형 통신 및 보안 모듈' }),
        tags: ['Extension'] },
    ];

    /* 인테그레이션·개발자 센터·앱·도구: 인증 방식 태그가 없어, 제품 디렉터리에서 '인증 방식'을 고르면 나오지 않습니다. */
    const integration = [
      { key: 'genetec', title: 'Genetec', url: '/integration/genetec/',
        logo: { light: '/img/logo/integration-genetec.png', dark: '/img/logo/integration-genetec-dark.png', height: 26 },
        desc: translate({ id: 'catalog.integration.genetec.desc', message: 'Genetec Security Center와 슈프리마 장치를 연동하는 가이드' }) },
      { key: 'gallagher', title: 'Gallagher', url: '/integration/gallagher/',
        logo: { light: '/img/logo/integration-gallagher.png', dark: '/img/logo/integration-gallagher.png', height: 38 },
        desc: translate({ id: 'catalog.integration.gallagher.desc', message: 'Gallagher Command Centre와 슈프리마 장치를 연동하는 가이드' }) },
      // 첫 페이지에서 C•CURE Middleware와 Suprema Device Hub (C•CURE Connector) 중 맞는 가이드를 고릅니다.
      { key: 'ccure', title: 'Software House', url: '/integration/ccure/software-house-index',
        logo: { light: '/img/logo/integration-software-house.png', dark: '/img/logo/integration-software-house-dark.png', height: 20 },
        desc: translate({ id: 'catalog.integration.ccure.desc2', message: 'C•CURE 9000과 슈프리마 장치를 연동하는 두 가지 방법(C•CURE Middleware, Suprema Device Hub) 안내' }) },
      { key: 'milestone', title: 'Milestone', url: '/integration/milestone/',
        logo: { light: '/img/logo/integration-milestone.png', dark: '/img/logo/integration-milestone.png', height: 30 },
        desc: translate({ id: 'catalog.integration.milestone.desc', message: 'Milestone XProtect와 BioStar X를 연동하는 가이드' }) },
    ];

    /* url이 https://로 시작하면 외부 사이트로, 새 탭에서 열립니다. */
    const developer = [
      { key: 'bsxapi', title: 'BioStar X API', url: '/developer/bsxapi',
        desc: translate({ id: 'catalog.developer.bsxapi.desc', message: 'BioStar X를 외부 시스템과 연동하는 API' }) },
      { key: 'clueapi', title: 'CLUe API', url: '/developer/clue',
        desc: translate({ id: 'catalog.developer.clueapi.desc', message: 'CLUe를 외부 시스템과 연동하는 API' }) },
      { key: 'vionyxapi', title: 'ViOnyx AI Camera API', url: '/developer/vionyx',
        desc: translate({ id: 'catalog.developer.vionyxapi.desc', message: 'ViOnyx 카메라를 외부 시스템과 연동하는 API' }) },
      { key: 'devicesdk', title: 'BioStar Device SDK', url: '/developer/biostar_sdk/start',
        desc: translate({ id: 'catalog.developer.devicesdk.desc', message: '슈프리마 장치를 직접 제어하는 애플리케이션을 만드는 개발 키트' }) },
      { key: 'gsdk', title: 'Suprema G-SDK', url: 'https://supremainc.github.io/g-sdk',
        desc: translate({ id: 'catalog.developer.gsdk.desc', message: 'gRPC 기반으로 슈프리마 장치를 제어하는 게이트웨이 SDK' }) },
      { key: 'bs2api', title: 'BioStar 2 API', url: 'https://bs2api.biostar2.com',
        desc: translate({ id: 'catalog.developer.bs2api.desc', message: 'BioStar 2를 외부 시스템과 연동하는 API' }) },
      { key: 'airdev', title: 'BioStar Air Developer', url: 'https://developers.biostarair.com',
        desc: translate({ id: 'catalog.developer.airdev.desc', message: 'BioStar Air를 외부 시스템과 연동하는 API' }) },
    ];

    const apps = [
      { key: 'device_manager', title: 'Device Manager', url: '/device/device_manager/',
        desc: translate({ id: 'catalog.apps.devicemanager.desc', message: 'BLE로 XPass D2, XPass 2, BioEntry W3, XPass Q2를 설정하는 모바일 앱' }) },
      { key: 'corestation_setup_manager', title: 'CoreStation Setup Manager', url: '/device/corestation_setup_manager/',
        desc: translate({ id: 'catalog.apps.cssetupmanager.desc', message: '현장에서 CoreStation의 네트워크와 배선 상태를 확인하는 웹 서버' }) },
    ];

    const keep = (list) => list.filter((p) => !p.onlyIfDoc || docExists(p.url));
    return {
      platform: keep(platform), aiCamera: keep(aiCamera), biometric: keep(biometric), rfMobile: keep(rfMobile),
      controller: keep(controller), peripheral: keep(peripheral), integration: keep(integration), developer: keep(developer), apps: keep(apps),
    };
  }, [currentLocale, docExists]);
}

/** 장치 분류 순서와 이름. 왼쪽 메뉴와 제품 디렉터리가 같은 순서를 씁니다. */
/* 장치 외 분류: 인테그레이션, 개발자 센터, 앱·도구 */
export function useOtherCategories() {
  const catalog = useProductCatalog();
  return useMemo(() => [
    { key: 'integration', label: translate({ id: 'homeNav.group.integration', message: '인테그레이션' }), items: catalog.integration },
    { key: 'developer', label: translate({ id: 'homeNav.group.developer', message: '개발자 센터' }), items: catalog.developer },
    { key: 'apps', label: translate({ id: 'homeNav.group.apps', message: '앱·도구' }), items: catalog.apps },
  ], [catalog]);
}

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
