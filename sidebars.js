// @ts-check
// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

import { type } from 'os';
import { getLocalizedConfigValue } from './utils/localization.js';
/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */

const isPreview = process.env.CONTEXT === 'preview';

/**
 * Sidebar configuration factory.
 * @param {boolean} preview - Whether to include preview-only sidebars
 * @returns {import('@docusaurus/plugin-content-docs').SidebarsConfig} Sidebar configuration
 */
function createSidebars(preview) {
  const sidebars = {
    // By default, Docusaurus generates a sidebar from the docs folder structure
    clueportal: [
      {
        type: 'category',
        label: 'CLUe',
        collapsed: false,
        collapsible: false,
        className: 'p-title',
        link: {
          type: 'doc',
          id: 'platform/clue/index',
        },
        items: [
          {
            type: 'category',
            label: 'CLUe 웹 포털 가이드',
            collapsed: false,
            items: [
              'platform/clue/web-portal-getting-started',
              'platform/clue/service-settings',
              'platform/clue/customer-api-integration',
              'platform/clue/fw-update',
              'platform/clue/add-device',
              'platform/clue/add-door',
              'platform/clue/fw-upgrade',
              'platform/clue/device-web-hook-settings',
              'platform/clue/view-audit-log',
              'platform/clue/mobile-app-start'
            ]
          },
          {
            type: 'category',
            label: '브랜치 관리자 가이드',
            items: [
              'platform/clue/branch-device-registration'
            ]
          },
          {
            type: 'category',
            label: '개발자',
            items: [
              'platform/clue/clue-api-guide',
              'platform/clue/clue-dynamic-qr-code',
              {
                type: 'link',
                href: 'pathname:///developer/clue',
                label: 'CLUe API',
              }
            ]
          }
        ]
      }
    ],
    aicamwebserver: [
    {
      type: 'category',
      label: 'ViOnyx Web Server',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/vionyx_webserver/index',
      },
      items: [
        {
          type: 'doc',
          id: 'device/vionyx_webserver/getting-started',
          className: 'cam--started'
        },
        {
          type: 'doc',
          id: 'device/vionyx_webserver/ui-navigation',
          className: 'cam--navigation'
        },
        {
          type: 'doc',
          id: 'device/vionyx_webserver/live-basic',
          className: 'cam--basiclive'
        },
        {
          type: 'category',
          label: 'AI 이벤트 관리하기',
          className: 'ai--event',
          link: {
            type: 'doc',
            id: 'device/vionyx_webserver/configure-ai-events-and-rules',
          },
          items: [
            'device/vionyx_webserver/configure-people-tracking',
            'device/vionyx_webserver/configure-intrusion',
            'device/vionyx_webserver/configure-line-crossing',
            'device/vionyx_webserver/configure-counting-people',
            'device/vionyx_webserver/configure-access-control',
            'device/vionyx_webserver/edit-delete-ai-event',
            'device/vionyx_webserver/set-ai-rule',
            'device/vionyx_webserver/manage-schedule',
            'device/vionyx_webserver/set-ai-advanced'
          ]
        },
        {
          type: 'category',
          label: '카메라 설정하기',
          className: 'cam--settings',
          link: {
            type: 'doc',
            id: 'device/vionyx_webserver/configure-camera-device',
          },
          items: [
            'device/vionyx_webserver/configure-video-profile',
            'device/vionyx_webserver/configure-camera-settings',
            'device/vionyx_webserver/configure-privacy-overlay',
            'device/vionyx_webserver/configure-date-time',
            'device/vionyx_webserver/configure-network',
            'device/vionyx_webserver/configure-rs485',
            'device/vionyx_webserver/configure-rtsp-onvif'
          ]
        },
        {
          type: 'category',
          label: '사용자 관리하기',
          className: 'cam--people',
          link: {
            type: 'doc',
            id: 'device/vionyx_webserver/manage-people',
          },
          items: [
            'device/vionyx_webserver/set-face-recognition',
            'device/vionyx_webserver/add-users',
            'device/vionyx_webserver/modify-delete-users',
            'device/vionyx_webserver/search-view-users'
          ]
        },
        {
          type: 'category',
          label: '출입 통제 관리하기',
          className: 'cam--access',
          link: {
            type: 'doc',
            id: 'device/vionyx_webserver/manage-access-control',
          },
          items: [
            'device/vionyx_webserver/manage-doors',
            'device/vionyx_webserver/manage-access-levels',
            'device/vionyx_webserver/control-doors',
            'device/vionyx_webserver/configure-door-rules'
          ]
        },
        {
          type: 'category',
          label: '시스템 구성하기',
          className: 'cam--system',
          link: {
            type: 'doc',
            id: 'device/vionyx_webserver/system-management',
          },
          items: [
            'device/vionyx_webserver/update-device-info',
            'device/vionyx_webserver/update-firmware',
            'device/vionyx_webserver/manage-device',
            'device/vionyx_webserver/upload-audio-clips',
            'device/vionyx_webserver/update-admin-password',
            'device/vionyx_webserver/manage-operators',
            'device/vionyx_webserver/view-system-logs',
            'device/vionyx_webserver/system-log-type'
          ]
        },
        'device/vionyx_webserver/appendices',
      ]
    }
  ],
  bsxplugins: [
    {
      type: 'category',
      label: 'BioStar X Plugins',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'platform/plugins/index',
      },
      items: [
        'platform/plugins/plugins-overview',
        'platform/plugins/getting-started',
        'platform/plugins/development-guide',
        'platform/plugins/registration-guide',
        'platform/plugins/troubleshooting'
      ]
    }
  ],
  biostarx_mobile: [
    {
      type: 'category',
      label: 'BioStar X 모바일',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'platform/biostar_x_mobile/index',
      },
      items: [
        'platform/biostar_x_mobile/before-you-start',
        'platform/biostar_x_mobile/getting-started',
        'platform/biostar_x_mobile/operator-permissions',
        'platform/biostar_x_mobile/app-settings',
        {
          type: 'category',
          label: '사용자 관리하기',
          link: {
            type: 'doc',
            id: 'platform/biostar_x_mobile/manage-users',
          },
          items: [
            'platform/biostar_x_mobile/add-user',
            'platform/biostar_x_mobile/edit-delete-user',
            'platform/biostar_x_mobile/view-user-log-event',
            'platform/biostar_x_mobile/search-users',
          ]
        },
        {
          type: 'category', 
          label: '출입문 관리하기',
          link: {
            type: 'doc',
            id: 'platform/biostar_x_mobile/manage-doors',
          },
          items: [
            'platform/biostar_x_mobile/remote-control-door',
            'platform/biostar_x_mobile/view-door-details',
            'platform/biostar_x_mobile/search-doors',
          ]
        },
        'platform/biostar_x_mobile/manage-devices',
        'platform/biostar_x_mobile/view-realtime-log',
        'platform/biostar_x_mobile/view-past-events',
        'platform/biostar_x_mobile/check-resolve-alerts',
        'platform/biostar_x_mobile/start-rollcall',
        'platform/biostar_x_mobile/use-quickaction',
        'platform/biostar_x_mobile/change-password',
        'platform/biostar_x_mobile/appendices',
      ]
    }
  ],
  biostar_air: [
    {
      type: 'category',
      label: 'BioStar Air',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'platform/biostar_air/index',
      },
      items: [
        {
          type: 'category',
          label: 'BioStar Air란?',
          link: {
            type: 'doc',
            id: 'platform/biostar_air/what-is-biostar-air'
          },
          items: [
            'platform/biostar_air/access-control-hardware-compatibility',
            'platform/biostar_air/security-overview'
          ]
        },
        {
          type: 'category',
          label: '사이트 관리자',
          link: {
            type: 'doc',
            id: 'platform/biostar_air/site-admin-guide',
          },
          items: [
            'platform/biostar_air/getting-started',
            'platform/biostar_air/site-selector',
            'platform/biostar_air/managing-sites-with-app',
            {
              type: 'category',
              label: '사이트 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/site-management',
              },
              items: [
                {
                  type: 'category',
                  label: '사용자',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/managing-users',
                  },
                  items: [
                    'platform/biostar_air/adding-individual-users',
                    'platform/biostar_air/user-management-user-list',
                    'platform/biostar_air/adding-users-in-bulk',
                    'platform/biostar_air/managing-user-groups',
                    'platform/biostar_air/managing-card-templates',
                    'platform/biostar_air/user-card-types',
                    'platform/biostar_air/linkpass-credentials',
                  ]
                },
                {
                  type: 'category',
                  label: '장치',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/manage-device',
                  },
                  items: [
                    'platform/biostar_air/manage-device-with-app',
                    'platform/biostar_air/managing-registered-devices',
                    'platform/biostar_air/register-panels',
                    'platform/biostar_air/manage-registered-panels',
                    'platform/biostar_air/add-manage-device-to-panel',
                    'platform/biostar_air/add-secondary-device-to-reader',
                    'platform/biostar_air/manage-device-group',
                    'platform/biostar_air/device-info-settings',
                    'platform/biostar_air/configuring-the-airfob-patch-and-tag',
                    'platform/biostar_air/biometric-readers-and-credentials',
                    'platform/biostar_air/how-to-upgrade-firmware',
                  ]
                },
                {
                  type: 'category',
                  label: '출입문',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/manage-door',
                  },
                  items: [
                    'platform/biostar_air/managing-registered-doors',
                    'platform/biostar_air/managing-door-groups',
                    'platform/biostar_air/managing-door-schedules',
                  ]
                },
                {
                  type: 'category',
                  label: '엘리베이터',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/manage-elevator'
                  },
                  items: [
                    'platform/biostar_air/elevator-add-edit-delete',
                    'platform/biostar_air/elevator-set-floor-access',
                  ]
                },
                {
                  type: 'category',
                  label: '출입 권한',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/manage-access-authority',
                  },
                  items: [
                    'platform/biostar_air/manage-holiday-group',
                    'platform/biostar_air/manage-schedule',
                    'platform/biostar_air/manage-access-level',
                    'platform/biostar_air/manage-floor-level',
                  ]
                },
                {
                  type: 'category',
                  label: '구역 관리',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/zone-management',
                  },
                  items: [
                    'platform/biostar_air/manage-zone',
                    'platform/biostar_air/manage-violation',
                    'platform/biostar_air/manage-intrusion-zone',
                  ]
                },
                {
                  type: 'category',
                  label: 'Monitoring',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/monitoring',
                  },
                  items: [
                    'platform/biostar_air/monitoring-event-logs',
                    'platform/biostar_air/monitoring-audit-logs',
                    'platform/biostar_air/monitoring-alert-report-history',
                    'platform/biostar_air/monitoring-door-status',
                  ]
                },
                {
                  type: 'category',
                  label: '안전',
                  link: {
                    type: 'doc',
                    id: 'platform/biostar_air/safety-management',
                  },
                  items: [
                    'platform/biostar_air/manage-presence',
                    'platform/biostar_air/managing-roll-call-fire-muster',
                    'platform/biostar_air/multi-building-presence-muster'
                  ]
                },
              ]
            },
            {
              type: 'category',
              label: '사이트 설정하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/settings',
              },
              items: [
                'platform/biostar_air/site-basic-settings',
                'platform/biostar_air/site-advanced-settings',
                'platform/biostar_air/site-security-settings',
                'platform/biostar_air/site-api-credentials',
                'platform/biostar_air/site-additional-settings',
                'platform/biostar_air/managing-administrators',
                'platform/biostar_air/managing-technician',
                'platform/biostar_air/account-settings'
              ]
            },
            {
              type: 'category',
              label: 'SSO & SCIM 설정하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/site-sso-scim-settings',
              },
              items: [
                'platform/biostar_air/site-sso-scim-basic-settings',
                'platform/biostar_air/site-sso-scim-entra-id-setup',
                'platform/biostar_air/site-sso-scim-okta-setup',
              ]
            },
            {
              type: 'category',
              label: '추가 사이트 구성하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/service-configuration',
              },
              items: [
                'platform/biostar_air/openeye-vms-integration',
                'platform/biostar_air/daylight-saving-time',
                'platform/biostar_air/customizing-email-templates',
                'platform/biostar_air/settings-alert-report',
                'platform/biostar_air/custom-wiegand-card-formats',
                'platform/biostar_air/configuring-ta',
                'platform/biostar_air/reports-time-attendance-reports',
                'platform/biostar_air/configuring-reports',
              ]
            },
          ]
        },
        {
          type: 'category',
          label: '파트너 및 설치 관리자',
          link: {
            type: 'doc',
            id: 'platform/biostar_air/partner-install-guide',
          },
          items: [
            'platform/biostar_air/biostar-air-partner-portal-detailed-use',
            'platform/biostar_air/federated-sites',
            'platform/biostar_air/partner-administrator',
            'platform/biostar_air/partner-assign-admin',
            {
              type: 'category',
              label: '파트너 기술자 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/technician-overview',
              },
              items: [
                'platform/biostar_air/technician-access',
                'platform/biostar_air/assign-technician',
              ]
            },
            {
              type: 'category',
              label: '하드웨어 설치하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/hardware-setup',
              },
              items: [
                'platform/biostar_air/sip-intercom-for-biostation3',
                'platform/biostar_air/ip-camera-support-and-configuration',
                'platform/biostar_air/install-airfob-patch',
                'platform/biostar_air/configuring-the-sio2-secure-module',
                'platform/biostar_air/wiring-alarm-panel-to-cs20',
                'platform/biostar_air/e200-qr-scanner',
                'platform/biostar_air/site-setup-networking',
              ]
            },
          ]
        },
        {
          type: 'category',
          label: '인증된 사용자',
          link: {
            type: 'doc',
            id: 'platform/biostar_air/credential-users-guide',
          },
          items: [
            'platform/biostar_air/opening-doors-with-mobile-credentials',
            'platform/biostar_air/suprema-pass-app-advanced-features',
            'platform/biostar_air/suprema-pass-app-sensitivity-settings',
            'platform/biostar_air/arm-disarm-alarm-with-reader',
          ]
        },
        {
          type: 'category',
          label: '개발자',
          link: {
            type: 'doc',
            id: 'platform/biostar_air/developer-guide',
          },
          items: [
            'platform/biostar_air/integration-quickstart',
            'platform/biostar_air/api-authentication',
            'platform/biostar_air/api-user-management',
          ]
        },
        // {
        //   type: 'doc',
        //   label: '활용 안내',
        //   id: 'platform/biostar_air/how-to-guide',
        // },
        {
          type: 'category',
          label: '문제 해결',
          link: {
            type: 'doc',
            id: 'platform/biostar_air/troubleshooting',
          },
          items: [
            'platform/biostar_air/troubleshooting-adding-users-in-bulk',
            'platform/biostar_air/troubleshooting-suprema-pass-app',
            'platform/biostar_air/troubleshooting-keypad-pin-authentication',
            'platform/biostar_air/location-services-issues',
            'platform/biostar_air/video-troubleshooting',
          ]
        },
        {
          type: 'html',
          value: '<hr />'
        },
        // 릴리스 노트용 사이드바
        // {
        //   type: 'category',
        //   label: '릴리스 노트',
        //   link: {
        //     type: 'doc',
        //     id: 'platform/biostar_air/release-notes/firmware',
        //   },
        //   items: [
        //     'platform/biostar_air/release-notes/cs20-release-notes',
        //   ]
        // },
        {
          type: 'category',
          label: 'Release Notes',
          link: {
            type: 'doc',
            id: 'platform/biostar_air/release-notes',
          },
          items: [
            {
              type: 'category',
              label: '소프트웨어',
              key: 'bsairReleaseNotes',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/release-notes/software',
              },
              items: [
                'platform/biostar_air/release-notes/bsair-release-notes'
              ]
            },
            {
              type: 'category',
              label: '펌웨어',
              link: {
                type: 'doc',
                id: 'platform/biostar_air/release-notes/firmware',
              },
              items: [
                'platform/biostar_air/release-notes/bew3-release-notes',
                'platform/biostar_air/release-notes/bs3-release-notes',
                'platform/biostar_air/release-notes/xp2-release-notes',
                'platform/biostar_air/release-notes/xpd2-release-notes',
                'platform/biostar_air/release-notes/xs2-release-notes',
                'platform/biostar_air/release-notes/cs20-release-notes',
              ]
            }
          ]
        }
      ]
    }
  ],
  bsx_hardening: [
    {
      type: 'category',
      label: 'BioStar X 보안 강화',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'how-to/bsx_hardening/index',
      },
      items: [
        'how-to/bsx_hardening/security-principle',
        {
          type: 'category',
          label: '서버 보안 강화',
          link: {
            type: 'doc',
            id: 'how-to/bsx_hardening/server-hardening-overview',
          },
          items: [
            'how-to/bsx_hardening/os-configuration',
            'how-to/bsx_hardening/users-access-control',
            'how-to/bsx_hardening/network-firewall',
            'how-to/bsx_hardening/service-application-hierarchy',
            'how-to/bsx_hardening/protect-database-data',
            'how-to/bsx_hardening/monitoring-audit',
            'how-to/bsx_hardening/patch-maintenance',
            'how-to/bsx_hardening/physical-security',
          ]
        },
        {
          type: 'category',
          label: 'BioStar X 강화',
          link: {
            type: 'doc',
            id: 'how-to/bsx_hardening/hardening-biostarx'
          },
          items: [
            'how-to/bsx_hardening/bsx-system-security',
            'how-to/bsx_hardening/bsx-privacy-data-security'
          ]
        },
        'how-to/bsx_hardening/hardening-suprema-device',
        'how-to/bsx_hardening/references',
        'how-to/bsx_hardening/appendices',
      ]
    }
  ],
  bs2_technical_resources: [
    {
      type: 'category',
      label: 'BioStar 2 기술 자료',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'how-to/bs2_technical_resources/index',
      },
      items: [
        {
          type: 'category',
          label: '기능별 사용 가이드',
          link: {
            type: 'doc',
            id: 'how-to/bs2_technical_resources/feature_guides/index',
          },
          items: [
            {
              type: 'category',
              label: '기초 과정',
              link: {
                type: 'doc',
                id: 'how-to/bs2_technical_resources/feature_guides/fundamental/index',
              },
              items: [
                'how-to/bs2_technical_resources/feature_guides/fundamental/biostar2-overview',
                'how-to/bs2_technical_resources/feature_guides/fundamental/biostar2-differences',
                'how-to/bs2_technical_resources/feature_guides/fundamental/dm-20-centralized-system',
                'how-to/bs2_technical_resources/feature_guides/fundamental/osdp-overview',
              ]
            },
            {
              type: 'category',
              label: '시스템 구성',
              link: {
                type: 'doc',
                id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/index',
              },
              items: [
                {
                  type: 'category',
                  label: '일반',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/general',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/installation',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/install-mariadb',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/install-mssql',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/web-client-connection',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/http-https-protocol',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/license-activation',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/hexadecimal-card-key',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/hashkey-management',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/server-port-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/daylight-saving-time',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/login-id-options',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/usb-user-log-import-export',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/biostar1-migration-tool',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-language-file-upgrade',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/setting-conf-auto-backup',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/mssql-windows-auth',
                  ]
                },
                {
                  type: 'category',
                  label: '사용자',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/user',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/user-enrollment',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/csn-wiegand-card-enrollment',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/smart-card-issuance',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-level',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-level-example-v263',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/wiegand-output-by-auth-mode',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/private-auth-mode',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/slave-fingerprint-enrollment',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/alphanumeric-user-id',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/user-export-import',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-user-fields',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-user-deletion',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/email-field-symbols',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/csv-mobile-access-card',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/visual-face-enrollment',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/csv-visual-face-batch',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/new-user-export-import',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/biostar-qr-issuance',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/third-party-qr',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/csv-pin-input',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/wiegand-card-id-leading-zero',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/csv-import-error-description',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/hide-face-preview-image',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/visual-face-image-extraction',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/visual-face-migration',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/user-partial-update-bs3',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/simplified-mobile-face-enrollment',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/visual-face-import-by-user-id',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/user-partial-update-bs3-fw-100',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/login-mfa',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/suprema-mobile-credential',
                  ]
                },
                {
                  type: 'category',
                  label: '장치',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/device',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/add-devices',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/corestation-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/corestation-external-wiegand',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-server-sync',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-user-data-sync',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/dm-20-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/third-party-controller-auth-result',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/group-matching',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/wiegand-output-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-administrator',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-batch-upgrade',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-batch-edit',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/secure-communication-tls',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/enrollment-device-registration',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/sip-auth-id',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/xpass-d2-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/duress-event-action',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/one-device-legacy-mode',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/secure-tamper',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/wiegand-in-out-simultaneous',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/factory-default-keep-network',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/d2-keypad-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-overview-user-management',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-input-event-name',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/wiegand-auth-result-user-id',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/input-event-alert-sound',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/credential-duplication-check',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/card-type-selection',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/anti-tailgating-input',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/batch-edit-administrators',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-administrator-limit',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/corestation-faq',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/bs2-output-port-trigger-action',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/facestation-f2-thermal',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/intelligent-slave',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/smart-card-byte-order',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/x-station-2-corestation-slave',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/qr-as-card',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-text-message',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-custom-language',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/face-detection-setting',
                  ]
                },
                {
                  type: 'category',
                  label: '출입문',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/door',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/door-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/door-open-event-logs',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/timed-anti-passback',
                  ]
                },
                {
                  type: 'category',
                  label: '출입통제',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/ac',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/access-group-creation',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/access-group-level-count',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/unlimited-access-group-level',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/unlimited-floor-level',
                  ]
                },
                {
                  type: 'category',
                  label: '구역',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/zone',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/apb-zone',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/fire-alarm-zone',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/scheduled-lock-unlock-zone',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/alarm-zone',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/interlock-zone',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/muster-zone',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/apb-reset-by-user',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/scheduled-unlock-zone-elevator',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/apb-zone-door-sensor',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/occupancy-limit-zone',
                  ]
                },
                'how-to/bs2_technical_resources/feature_guides/system_configuration/ac-report',
                {
                  type: 'category',
                  label: '근태관리',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/ta',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-overview',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-device-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-fixed-shift',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-flexible-shift',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-floating-shift',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-break-time',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-report-edit',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-temporary-schedule',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-day-start-time',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-worktime-without-ta-key',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-case-study',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-weekend-days',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-meal-deduction',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-shift-over-24h',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-first-in-last-out',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-report-sorting',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-report-custom-user-field',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-custom-level',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-general-user-report-update',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-wiegand-device',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-punch-log-deletion',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ta-hostname-access-issue',
                  ]
                },
                {
                  type: 'category',
                  label: '모니터링',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/monitoring',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/monitoring-overview',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/monitoring-tna-key-field',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/monitoring-page-search',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/event-log-door-field',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/graphic-map',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/user-enrollment-source',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/muster-status-sorting',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/thermal-camera-temperature-log',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/monitoring-door-open-logs',
                  ]
                },
                {
                  type: 'category',
                  label: '모바일',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/mobile-app',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-manager-app',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-manager-app-smart-card-layout',
                  ]
                },
                {
                  type: 'category',
                  label: '설정',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/setting',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/alert-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/audit-trail',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/trigger-action',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-disconnect-email',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/device-disconnect-popup',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/server-matching',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-admin-monitoring',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/aoc-personal-info-deletion',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/log-auto-deletion',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/desfire-ev1-advanced',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ad-user-group-sync',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ad-user-id-mapping',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/user-id-sorting',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/security-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/specific-devices-option',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/alert-list-alarm-monitor',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/image-log-storage',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/mobile-access-v2714',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/suprema-mobile-access',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-level-zone',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/dynamic-site-configuration',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/ad-account-login',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/smtp-settings',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/custom-smart-card-layout',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/smart-card-layout-improvement',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/backup-restore',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/osdp-wireless-door-lock',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/webcam-profile-visual-face',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/felica-smart-card-layout',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/auto-user-sync-all-devices',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/secure-communication-connection',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/odbc-driver-17',
                  ]
                },
                'how-to/bs2_technical_resources/feature_guides/system_configuration/milestone-integration',
                {
                  type: 'category',
                  label: '방문자',
                  link: {
                    type: 'doc',
                    id: 'how-to/bs2_technical_resources/feature_guides/system_configuration/visitor',
                  },
                  items: [
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/visitor-self-registration',
                    'how-to/bs2_technical_resources/feature_guides/system_configuration/visitor-fingerprint-search',
                  ]
                }
              ]
            },
            {
              type: 'category',
              label: '시스템 설계 및 개발',
              link: {
                type: 'doc',
                id: 'how-to/bs2_technical_resources/feature_guides/system_design_dev/index',
              },
              items: [
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/integration-options-1',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/integration-options-2',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/integration-options-3-gsdk',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/api-quick-start',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/api-local-structure',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/api-local-swagger-postman',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/api-card-assign',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/api-card-unassign',
                'how-to/bs2_technical_resources/feature_guides/system_design_dev/api-biomini-fingerprint',
              ]
            }
          ]
        },
        {
          type: 'category',
          label: '기술 가이드',
          link: {
            type: 'doc',
            id: 'how-to/bs2_technical_resources/technical_guides/index',
          },
          items: [
            'how-to/bs2_technical_resources/technical_guides/failover-overview',
            'how-to/bs2_technical_resources/technical_guides/installation-enrollment-guide',
          ]
        },
        {
          type: 'category',
          label: '기술 백서',
          link: {
            type: 'doc',
            id: 'how-to/bs2_technical_resources/white_paper/index',
          },
          items: [
            'how-to/bs2_technical_resources/white_paper/bs2-mobile-card',
            'how-to/bs2_technical_resources/white_paper/facestation-2-intro',
            'how-to/bs2_technical_resources/white_paper/ta-system-intro',
            'how-to/bs2_technical_resources/white_paper/api-ecosystem',
          ]
        },
        {
          type: 'category',
          label: '응용 노트',
          link: {
            type: 'doc',
            id: 'how-to/bs2_technical_resources/application_note/index',
          },
          items: [
            'how-to/bs2_technical_resources/application_note/elevator-settings',
            'how-to/bs2_technical_resources/application_note/dm-20-wiring-examples',
          ]
        },
        {
          type: 'category',
          label: '보안 관련 안내',
          link: {
            type: 'doc',
            id: 'how-to/bs2_technical_resources/security/index',
          },
          items: [
            'how-to/bs2_technical_resources/security/server-hardening-guide',
            'how-to/bs2_technical_resources/security/web-security',
            'how-to/bs2_technical_resources/security/vulnerability-announcements',
          ]
        }
      ]
    }
  ],
  biostarx: [
    {
      type: 'category',
      label: 'BioStar X',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'platform/biostar_x/index',
      },
      items: [
        {
          type: 'category',
          label: '개요',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/overview',
          },
          items: [
            'platform/biostar_x/before-start',
            'platform/biostar_x/supported-device',
            'platform/biostar_x/system-requirements',
          ],
        },
        {
          type: 'category',
          label: '시작하기',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/getting-started',
          },
          items: [
            'platform/biostar_x/check-ethernet',
            'platform/biostar_x/express-install',
            'platform/biostar_x/custom-install',
            'platform/biostar_x/migration-x',
            'platform/biostar_x/install-communication-server',
            'platform/biostar_x/login',
            'platform/biostar_x/register-license-key',
            'platform/biostar_x/initial-setup-guide',
          ]
        },
        {
          type: 'category',
          label: '서버 관리',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/server-management',
          },
          items: [
            'platform/biostar_x/manage-server',
            'platform/biostar_x/service-settings',
            'platform/biostar_x/change-ip',
            'platform/biostar_x/change-port',
            'platform/biostar_x/change-db',
            'platform/biostar_x/add-sub-db',
            'platform/biostar_x/ad-encrypt',
            'platform/biostar_x/remove-server'
          ]
        },
        'platform/biostar_x/ui-launcher',
        {
          type: 'category',
          label: '사용자',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/how-to-guide-user',
          },
          items: [
            'platform/biostar_x/user-group-manage',
            'platform/biostar_x/add-user',
            'platform/biostar_x/add-user-basic-info',
            {
              type: 'category',
              label: '사용자 크리덴셜 등록하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/enroll-credential'
              },
              items: [
                'platform/biostar_x/enroll-credential-securitylevel',
                'platform/biostar_x/enroll-credential-authmode',
                'platform/biostar_x/enroll-credential-fingerprint',
                'platform/biostar_x/enroll-credential-ir-face',
                'platform/biostar_x/enroll-credential-face',
                'platform/biostar_x/enroll-credential-card',
                'platform/biostar_x/enroll-credential-mobile',
                'platform/biostar_x/enroll-credential-qrbarcode',
                'platform/biostar_x/enroll-credential-pin',
              ]
            },
            'platform/biostar_x/set-permission',
            'platform/biostar_x/set-user-advanced',
            'platform/biostar_x/add-user-by-scanning-passport',
            'platform/biostar_x/view-users',
            {
              type: 'category',
              label: '사용자 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/user-manage'
              },
              items: [
                'platform/biostar_x/edit-user',
                'platform/biostar_x/change-login-password',
                'platform/biostar_x/delete-user',
                'platform/biostar_x/transfer-user-info-to-device',
                // 'platform/biostar_x/delete-user-info-from-device',
                'platform/biostar_x/trace-user-access-log',
                'platform/biostar_x/export-import-user-info'
              ]
            },
            // 'platform/biostar_x/user-template',
            'platform/biostar_x/view-user-by-access',
            'platform/biostar_x/login-with-mfa',
            'platform/biostar_x/batch-import-face',
            'platform/biostar_x/face-duplicate-check',
            'platform/biostar_x/migration-face',
            'platform/biostar_x/lockoverride'
          ]
        },
        {
          type: 'category',
          label: '모니터링',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/how-to-guide-monitoring',
          },
          items: [
            {
              type: 'category',
              label: '출입문 모니터링하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/monitoring-door'
              },
              items: [
                'platform/biostar_x/check-door-status',
                'platform/biostar_x/control-door',
                'platform/biostar_x/control-elevator',
                'platform/biostar_x/control-zone',
                'platform/biostar_x/monitoring-batch-control',
              ]
            },
            'platform/biostar_x/monitoring-map',
            'platform/biostar_x/monitoring-device',
            'platform/biostar_x/monitoring-video',
            'platform/biostar_x/monitoring-event'
          ]
        },
        {
          type: 'category',
          label: '데이터',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/how-to-guide-data'
          },
          items: [
            'platform/biostar_x/data-generate-reports',
            'platform/biostar_x/data-automatic-report-schedule',
            'platform/biostar_x/data-settings'
          ]
        },
        {
          type: 'category',
          label: '대시보드',
          key: "bsxDashboard",
          link: {
            type: 'doc',
            id: 'platform/biostar_x/how-to-guide-dashboard',
          },
          items: [
            'platform/biostar_x/dashboard-adding-widget',
            'platform/biostar_x/dashboard-edit-widget',
            'platform/biostar_x/dashboard-delete-widget'
          ]
        },
        {
          type: 'category',
          label: '설정',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/how-to-guide-settings',
          },
          items: [
            {
              type: 'category',
              label: '장치 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-manage-devices'
              },
              items: [
                'platform/biostar_x/settings-manage-device-group',
                'platform/biostar_x/settings-adding-devices',
                'platform/biostar_x/settings-adding-wiegand',
                'platform/biostar_x/settings-adding-slave-device',
                'platform/biostar_x/settings-device-using-wireless-door-lock',
                'platform/biostar_x/settings-device-manage-device-users',
                'platform/biostar_x/settings-device-upgrade-firmware',
                'platform/biostar_x/settings-device-using-functions'
              ]
            },
            {
              type: 'category',
              label: '장치 설정하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-device-details'
              },
              items: [
                'platform/biostar_x/settings-device-details-info',
                'platform/biostar_x/settings-device-details-network',
                'platform/biostar_x/settings-device-details-auth',
                'platform/biostar_x/settings-device-details-advanced',
                'platform/biostar_x/settings-device-details-thermal-mask',
                'platform/biostar_x/settings-device-details-interphone',
                'platform/biostar_x/settings-device-details-rtsp'
              ]
            },
            'platform/biostar_x/settings-device-image-log',
            'platform/biostar_x/settings-device-usb-agent',
            'platform/biostar_x/settings-device-connection-manager',
            {
              type: 'category',
              label: '출입문 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-manage-door'
              },
              items: [
                'platform/biostar_x/settings-manage-door-group',
                'platform/biostar_x/settings-door-add',
                'platform/biostar_x/settings-door-edit-info',
                'platform/biostar_x/settings-door-auth-control',
                'platform/biostar_x/settings-door-pre-alarm',
                'platform/biostar_x/settings-door-delete'
              ]
            },
            {
              type: 'category',
              label: '운영 권한 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-manage-account'
              },
              items: [
                'platform/biostar_x/settings-adding-custom-account',
              ]
            },
            'platform/biostar_x/settings-account-personal-data',
            'platform/biostar_x/settings-account-scan-passport',
            {
              type: 'category',
              label: '출입 통제 설정하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-access-control'
              },
              items: [
                'platform/biostar_x/settings-access-control-manage-access-level',
                'platform/biostar_x/settings-access-control-manage-access-group',
                'platform/biostar_x/settings-access-control-manage-floor-level',
                'platform/biostar_x/settings-access-control-ac-status'
              ]
            },
            'platform/biostar_x/settings-schedule',
            'platform/biostar_x/settings-triger-and-action',
            'platform/biostar_x/settings-custom-interface',
            'platform/biostar_x/settings-event-log-import',
            'platform/biostar_x/settings-alert',
            {
              type: 'category',
              label: '크리덴셜 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-credential-manage'
              },
              items: [
                'platform/biostar_x/settings-credential-card-manage',
                'platform/biostar_x/settings-credential-wiegand-format',
                'platform/biostar_x/settings-credential-smart-format',
                'platform/biostar_x/settings-credential-key-diversification',
                'platform/biostar_x/settings-card-printer',
                'platform/biostar_x/settings-credential-mobile-access-card',
                'platform/biostar_x/settings-credential-ir-face-group-matching'
              ]
            },
            {
              type: 'category',
              label: '라이선스 활성화하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-license',
              },
              items: [
                'platform/biostar_x/settings-license-biostar-x-license',
                'platform/biostar_x/settings-license-device-license'
              ]
            },
            {
              type: 'category',
              label: '감사 추적 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-system-audit-trail',
              },
              items: [
                'platform/biostar_x/settings-system-audit-trail-ac',
                'platform/biostar_x/settings-system-audit-trail-settings'
              ]
            },
            {
              type: 'category',
              label: '시스템 설정하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-system'
              },
              items: [
                'platform/biostar_x/settings-server-server',
                'platform/biostar_x/settings-server-https',
                'platform/biostar_x/settings-system-system-backup',
                'platform/biostar_x/settings-system-system-restore',
                'platform/biostar_x/settings-system-security',
                'platform/biostar_x/settings-system-daylight-saving-time',
                'platform/biostar_x/settings-email-setting',
                'platform/biostar_x/settings-preferences'
              ]
            }
          ]
        },
        {
          type: 'category',
          label: '고급 설정',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/how-to-guide-advanced-settings',
          },
          items: [
            {
              type: 'category',
              label: '엘리베이터 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-manage-elevators'
              },
              items: [
                'platform/biostar_x/settings-manage-elevators-group',
                'platform/biostar_x/settings-elevators-add',
                'platform/biostar_x/settings-elevators-edit-info',
                'platform/biostar_x/settings-elevators-delete'
              ]
            },
            {
              type: 'category',
              label: '고급 출입 통제 설정하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-advanced-ac',
              },
              items: [
                'platform/biostar_x/settings-advanced-ac-apb',
                'platform/biostar_x/settings-advanced-ac-fire-alarm',
                'platform/biostar_x/settings-advanced-ac-scheduled-lock',
                'platform/biostar_x/settings-advanced-ac-scheduled-unlock',
                'platform/biostar_x/settings-advanced-ac-intrusion-alarm',
                'platform/biostar_x/settings-advanced-ac-interlock',
                'platform/biostar_x/settings-advanced-ac-muster',
                'platform/biostar_x/settings-advanced-ac-occupancy',
                'platform/biostar_x/settings-advanced-ac-roll-call',
              ]
            },
            {
              type: 'category',
              label: '비디오 설정하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-videos'
              },
              items: [
                'platform/biostar_x/settings-video-integration',
                'platform/biostar_x/settings-videos-camera',
                'platform/biostar_x/settings-videos-rule',
              ]
            },
            {
              type: 'category',
              label: '맵 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/settings-map-management'
              },
              items: [
                'platform/biostar_x/settings-map-manage-floor',
                'platform/biostar_x/settings-map-manage-facility',
                'platform/biostar_x/settings-map-manage-area'
              ]
            },
            'platform/biostar_x/settings-visitor',
            'platform/biostar_x/settings-diretory-integration',
            'platform/biostar_x/settings-remote-access',
            'platform/biostar_x/settings-virtual-device-event-log'
          ]
        },
        {
          type: 'category',
          label: '플러그인',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/plugins',
          },
          items: [
            {
              type: 'category',
              label: '근태 관리 사용하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/tna',
              },
              items: [
                'platform/biostar_x/tna-rule-setting',
                'platform/biostar_x/tna-rule-shift-paycode',
                'platform/biostar_x/tna-rule-shift-day',
                'platform/biostar_x/tna-rule-shift-schedule',
                'platform/biostar_x/tna-rule-shift-overtime',
                'platform/biostar_x/tna-rule-schedule',
                'platform/biostar_x/tna-report',
                'platform/biostar_x/tna-report-edit',
                'platform/biostar_x/tna-settings',
                'platform/biostar_x/tna-audit-trail',
                'platform/biostar_x/tna-audit-trail-settings'
              ]
            },
            {
              type: 'category',
              label: '방문 신청 및 관리하기',
              link: {
                type: 'doc',
                id: 'platform/biostar_x/visitor',
              },
              items: [
                'platform/biostar_x/visitor-register',
                'platform/biostar_x/visitor-register-manage',
                'platform/biostar_x/visitor-register-checkin-manage',
                'platform/biostar_x/visitor-register-checkout-manage',
                'platform/biostar_x/visitor-register-all-manage',
                'platform/biostar_x/visitor-remove-expire-personal'
              ]
            }
          ]
        },
        {
          type: 'category',
          label: 'UI 알아보기',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/ui-overview'
          },
          items: [
            'platform/biostar_x/ui-common',
            'platform/biostar_x/ui-user',
            'platform/biostar_x/ui-monitoring',
            'platform/biostar_x/ui-dashboard',
            'platform/biostar_x/ui-settings'
          ]
        },
        'platform/biostar_x/licensing',
        'platform/biostar_x/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'platform/biostar_x/release-notes'
          },
          items: [
            'platform/biostar_x/release-notes/104',
            'platform/biostar_x/release-notes/103',
            'platform/biostar_x/release-notes/102',
            'platform/biostar_x/release-notes/101',
            'platform/biostar_x/release-notes/100',
          ]
        }
      ],
    },
  ],
  legal: [
    {
      type: 'category',
      label: 'Legal',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      items: [
        'legal/disclaimers',
        'legal/eula',
        'legal/open-source-licenses',
      ]
    }
  ],
  cookie: [
    'cookie'
  ],
  // 참고 문서 첫 페이지(reference/index)용 사이드바. 각 항목은 아래 사이드바로 옮겨졌고 여기서는 링크로만 안내합니다.
  referenceHub: [
    {
      type: 'category',
      label: '참조 문서',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'reference/index',
      },
      items: [
        {
          type: 'link',
          label: '용어집',
          href: '/reference/glossary',
        },
        {
          type: 'link',
          label: '제품 기능 및 사양 비교',
          href: '/reference/compares',
        },
        {
          type: 'link',
          label: '슈프리마 스마트 카드 발급 안내',
          href: '/reference/smartcardissue',
        },
      ]
    }
  ],
  glossary: [
    'reference/glossary'
  ],
  // 제품 기능 및 사양 비교 (홈 왼쪽 메뉴의 '제품 기능 및 사양 비교'와 연결)
  reference: [
        {
          type: "category",
          label: "제품 기능 및 사양 비교",
          collapsed: false,
          collapsible: false,
          className: 'p-title',
          link: {
            type: 'doc',
            id: 'reference/compares/index',
          },
          items: [
            {
              type: 'category',
              label: '지문 인증 장치',
              items: [
                'reference/compares/fingerprint-devices-funcs',
                'reference/compares/fingerprint-devices-specs'
              ]
            },
            {
              type: 'category',
              label: '얼굴 인증 장치',
              items: [
                'reference/compares/face-devices-funcs',
                'reference/compares/face-devices-specs',
              ]
            },
            {
              type: 'category',
              label: 'RFID 장치',
              items: [
                'reference/compares/rfid-devices-funcs',
                'reference/compares/rfid-devices-specs',
              ]
            },
            {
              type: 'category',
              label: '지문 및 RFID 리더',
              items: [
                'reference/compares/finger-rfid-devices-funcs',
                'reference/compares/finger-rfid-devices-specs',
              ]
            },
            {
              type: 'category',
              label: '지능형 컨트롤러 및 주변 장치',
              items: [
                'reference/compares/controller-devices-funcs',
                'reference/compares/controller-devices-specs',
              ]
            }
          ]
        }
  ],
  howto: [
    {
      type: 'category',
      label: 'How-to Articles',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'how-to/index',
      },
      items: [
        {
          type: 'doc',
          id: 'how-to/master-admin',
          className: 'ce--only'
        },
        {
          type: 'link',
          label: 'BioStar X 보안 강화',
          description: getLocalizedConfigValue('hardeningGuideDescription'),
          href: '/how-to/bsx_hardening/',
        },
        {
          type: 'link',
          label: 'BioStar 2 기술 자료',
          description: getLocalizedConfigValue('technicalinformationDescription'),
          href: '/how-to/bs2_technical_resources/'
        },
        {
          type: 'category',
          label: '공통 기술 자료',
          link: {
            type: 'doc',
            id: 'how-to/common_technical_resources/index',
          },
          items: [
            'how-to/common_technical_resources/face-auth-guide',
            'how-to/common_technical_resources/product-cleaning-disinfection',
            'how-to/common_technical_resources/rs485-wiring-guide',
            'how-to/common_technical_resources/relay-usage-guide',
          ]
        },
        'reference/smartcardissue'
      ]
    }
  ],
  corestation: [
    {
      type: 'category',
      label: 'CoreStation',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/corestation_40/index',
      },
      items: [
        'device/corestation_40/safety-instructions',
        'device/corestation_40/getting-started',
        'device/corestation_40/installation',
        'device/corestation_40/product-specifications',
        'device/corestation_40/regulatory-information',
        'device/corestation_40/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/corestation_40/release-notes/index',
          },
          items: [
            'device/corestation_40/release-notes/174',
            'device/corestation_40/release-notes/173',
            'device/corestation_40/release-notes/172',
            'device/corestation_40/release-notes/171',
            'device/corestation_40/release-notes/161',
            'device/corestation_40/release-notes/153',
            'device/corestation_40/release-notes/152',
            'device/corestation_40/release-notes/151',
            'device/corestation_40/release-notes/141',
            'device/corestation_40/release-notes/140',
            'device/corestation_40/release-notes/131',
            'device/corestation_40/release-notes/130',
            'device/corestation_40/release-notes/120',
            'device/corestation_40/release-notes/112',
            'device/corestation_40/release-notes/111',
            'device/corestation_40/release-notes/110',
            'device/corestation_40/release-notes/100',
          ]
        },
      ]
    }
  ],
  corestation_ul: [
    {
      type: 'category',
      label: 'CoreStation UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/corestation_40_ul/index',
      },
      items: [
        'device/corestation_40_ul/safety-instructions',
        'device/corestation_40_ul/getting-started',
        'device/corestation_40_ul/installation',
        'device/corestation_40_ul/product-specifications',
        'device/corestation_40_ul/regulatory-information',
        'device/corestation_40_ul/appendices',
      ]
    }
  ],
  corestation20: [
    {
      type: 'category',
      label: 'CoreStation 20',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/corestation_20/index',
      },
      items: [
        'device/corestation_20/safety-instructions',
        'device/corestation_20/getting-started',
        'device/corestation_20/installation',
        'device/corestation_20/product-specifications',
        'device/corestation_20/regulatory-information',
        'device/corestation_20/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/corestation_20/release-notes/index',
          },
          items: [
            'device/corestation_20/release-notes/106',
            'device/corestation_20/release-notes/105',
            'device/corestation_20/release-notes/104',
            'device/corestation_20/release-notes/103',
            'device/corestation_20/release-notes/102',
            'device/corestation_20/release-notes/101',
            'device/corestation_20/release-notes/100',
          ]
        },
      ]
    }
  ],
  corestation20_ul: [
    {
      type: 'category',
      label: 'CoreStation 20 UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/corestation_20_ul/index',
      },
      items: [
        'device/corestation_20_ul/safety-instructions',
        'device/corestation_20_ul/getting-started',
        'device/corestation_20_ul/installation',
        'device/corestation_20_ul/product-specifications',
        'device/corestation_20_ul/regulatory-information',
        'device/corestation_20_ul/appendices',
      ]
    }
  ],
  enclosure: [
    {
      type: 'category',
      label: 'Enclosure',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/enclosure/index',
      },
      items: [
        'device/enclosure/safety-instructions',
        'device/enclosure/getting-started',
        'device/enclosure/installation',
        'device/enclosure/product-specifications',
        'device/enclosure/appendices'
      ]
    }
  ],
  doorinterface: [
    {
      type: 'category',
      label: 'Door Interface',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/doorinterface/index',
      },
      items: [
        'device/doorinterface/safety-instructions',
        'device/doorinterface/getting-started',
        'device/doorinterface/installation',
        'device/doorinterface/product-specifications',
        'device/doorinterface/regulatory-information',
        'device/doorinterface/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/doorinterface/release-notes/index',
          },
          items: [
            'device/doorinterface/release-notes/103',
            'device/doorinterface/release-notes/102',
            'device/doorinterface/release-notes/101',
            'device/doorinterface/release-notes/100',
          ]
        },
      ]
    }
  ],
  doorinterface_ul: [
    {
      type: 'category',
      label: 'Door Interface UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/doorinterface_ul/index',
      },
      items: [
        'device/doorinterface_ul/safety-instructions',
        'device/doorinterface_ul/getting-started',
        'device/doorinterface_ul/installation',
        'device/doorinterface_ul/product-specifications',
        'device/doorinterface_ul/regulatory-information',
        'device/doorinterface_ul/appendices',
      ]
    }
  ],
  doormodule: [
    {
      type: 'category',
      label: 'Door Module',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/doormodule/index',
      },
      items: [
        'device/doormodule/safety-instructions',
        'device/doormodule/getting-started',
        'device/doormodule/installation',
        'device/doormodule/product-specifications',
        'device/doormodule/regulatory-information',
        'device/doormodule/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/doormodule/release-notes/index',
          },
          items: [
            'device/doormodule/release-notes/122',
            'device/doormodule/release-notes/121',
            'device/doormodule/release-notes/120',
            'device/doormodule/release-notes/115',
            'device/doormodule/release-notes/114',
            'device/doormodule/release-notes/113',
            'device/doormodule/release-notes/112',
            'device/doormodule/release-notes/1015',
            'device/doormodule/release-notes/1014',
            'device/doormodule/release-notes/1013',
            'device/doormodule/release-notes/100',
          ]
        },
      ]
    }
  ],
  inputmodule: [
    {
      type: 'category',
      label: 'Input Module',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/inputmodule/index',
      },
      items: [
        'device/inputmodule/safety-instructions',
        'device/inputmodule/getting-started',
        'device/inputmodule/installation',
        'device/inputmodule/product-specifications',
        'device/inputmodule/regulatory-information',
        'device/inputmodule/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/inputmodule/release-notes/index',
          },
          items: [
            'device/inputmodule/release-notes/100',
          ]
        },
      ]
    }
  ],
  outputmodule: [
    {
      type: 'category',
      label: 'Output Module',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/outputmodule/index',
      },
      items: [
        'device/outputmodule/safety-instructions',
        'device/outputmodule/getting-started',
        'device/outputmodule/installation',
        'device/outputmodule/product-specifications',
        'device/outputmodule/regulatory-information',
        'device/outputmodule/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/outputmodule/release-notes/index',
          },
          items: [
            'device/outputmodule/release-notes/121',
            'device/outputmodule/release-notes/120',
            'device/outputmodule/release-notes/110',
            'device/outputmodule/release-notes/100',
          ]
        },
      ]
    }
  ],
  securemodule: [
    {
      type: 'category',
      label: 'Secure I/O 2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/securemodule/index',
      },
      items: [
        'device/securemodule/safety-instructions',
        'device/securemodule/getting-started',
        'device/securemodule/installation',
        'device/securemodule/product-specifications',
        'device/securemodule/regulatory-information',
        'device/securemodule/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/securemodule/release-notes/index',
          },
          items: [
            'device/securemodule/release-notes/131',
            'device/securemodule/release-notes/130',
            'device/securemodule/release-notes/124',
            'device/securemodule/release-notes/123',
            'device/securemodule/release-notes/121',
            'device/securemodule/release-notes/119',
            'device/securemodule/release-notes/118',
            'device/securemodule/release-notes/117',
            'device/securemodule/release-notes/114',
            'device/securemodule/release-notes/112',
            'device/securemodule/release-notes/100',
          ]
        },
      ]
    }
  ],
  securemodule_ul: [
    {
      type: 'category',
      label: 'Secure I/O 2 UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/securemodule_ul/index',
      },
      items: [
        'device/securemodule_ul/safety-instructions',
        'device/securemodule_ul/getting-started',
        'device/securemodule_ul/installation',
        'device/securemodule_ul/product-specifications',
        'device/securemodule_ul/regulatory-information',
        'device/securemodule_ul/appendices',
      ]
    }
  ],
  extendedmodule: [
    {
      type: 'category',
      label: 'Extended Module',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/extendedmodule/index',
      },
      items: [
        'device/extendedmodule/safety-instructions',
        'device/extendedmodule/getting-started',
        'device/extendedmodule/installation',
        'device/extendedmodule/product-specifications',
        'device/extendedmodule/appendices'
      ]
    }
  ],
  extendedmodule_sc: [
    {
      type: 'category',
      label: 'Extended Module-SC',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/extendedmodule_sc/index',
      },
      items: [
        'device/extendedmodule_sc/safety-instructions',
        'device/extendedmodule_sc/getting-started',
        'device/extendedmodule_sc/installation',
        'device/extendedmodule_sc/product-specifications',
        'device/extendedmodule_sc/appendices'
      ]
    }
  ],
  facestationf2: [
    {
      type: 'category',
      label: 'FaceStation F2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/facestation_f2/index',
      },
      items: [
        'device/facestation_f2/safety-instructions',
        'device/facestation_f2/getting-started',
        'device/facestation_f2/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/facestation_f2/using-device',
          },
          items: [
            'device/facestation_f2/admin-menu',
            'device/facestation_f2/user',
            'device/facestation_f2/authentication',
            'device/facestation_f2/settings',
            'device/facestation_f2/event-log'
          ]
        },
        'device/facestation_f2/troubleshooting',
        'device/facestation_f2/product-specifications',
        'device/facestation_f2/regulatory-information',
        'device/facestation_f2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/facestation_f2/release-notes/index',
          },
          items: [
            'device/facestation_f2/release-notes/231',
            'device/facestation_f2/release-notes/230',
            'device/facestation_f2/release-notes/222',
            'device/facestation_f2/release-notes/221',
            'device/facestation_f2/release-notes/220',
            'device/facestation_f2/release-notes/214',
            'device/facestation_f2/release-notes/213',
            'device/facestation_f2/release-notes/212',
            'device/facestation_f2/release-notes/211',
            'device/facestation_f2/release-notes/210',
            'device/facestation_f2/release-notes/203',
            'device/facestation_f2/release-notes/202',
            'device/facestation_f2/release-notes/114',
            'device/facestation_f2/release-notes/112',
            'device/facestation_f2/release-notes/111',
            'device/facestation_f2/release-notes/105',
            'device/facestation_f2/release-notes/104',
            'device/facestation_f2/release-notes/103',
            'device/facestation_f2/release-notes/102',
            'device/facestation_f2/release-notes/101',
            'device/facestation_f2/release-notes/100',
          ]
        },
      ]
    }
  ],
  facestation2: [
    {
      type: 'category',
      label: 'FaceStation 2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/facestation_2/index',
      },
      items: [
        'device/facestation_2/safety-instructions',
        'device/facestation_2/getting-started',
        'device/facestation_2/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/facestation_2/using-device',
          },
          items: [
            'device/facestation_2/admin-menu',
            'device/facestation_2/user',
            'device/facestation_2/authentication',
            'device/facestation_2/settings',
            'device/facestation_2/event-log',
          ],
        },
        'device/facestation_2/troubleshooting',
        'device/facestation_2/product-specifications',
        'device/facestation_2/regulatory-information',
        'device/facestation_2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/facestation_2/release-notes/index',
          },
          items: [
            'device/facestation_2/release-notes/155',
            'device/facestation_2/release-notes/154',
            'device/facestation_2/release-notes/153',
            'device/facestation_2/release-notes/152',
            'device/facestation_2/release-notes/151',
            'device/facestation_2/release-notes/150',
            'device/facestation_2/release-notes/142',
            'device/facestation_2/release-notes/141',
            'device/facestation_2/release-notes/140',
            'device/facestation_2/release-notes/131',
            'device/facestation_2/release-notes/130',
            'device/facestation_2/release-notes/121',
            'device/facestation_2/release-notes/120',
            'device/facestation_2/release-notes/111',
            'device/facestation_2/release-notes/110',
            'device/facestation_2/release-notes/104',
            'device/facestation_2/release-notes/103',
            'device/facestation_2/release-notes/102',
            'device/facestation_2/release-notes/101',
            'device/facestation_2/release-notes/100',
          ]
        },
      ]
    }
  ],
  bioentryp2: [
    {
      type: 'category',
      label: 'BioEntry P2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/bioentry_p2/index',
      },
      items: [
        'device/bioentry_p2/safety-instructions',
        'device/bioentry_p2/getting-started',
        'device/bioentry_p2/installation',
        'device/bioentry_p2/product-specifications',
        'device/bioentry_p2/regulatory-information',
        'device/bioentry_p2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/bioentry_p2/release-notes/index',
          },
          items: [
            'device/bioentry_p2/release-notes/161',
            'device/bioentry_p2/release-notes/160',
            'device/bioentry_p2/release-notes/152',
            'device/bioentry_p2/release-notes/151',
            'device/bioentry_p2/release-notes/144',
            'device/bioentry_p2/release-notes/143',
            'device/bioentry_p2/release-notes/142',
            'device/bioentry_p2/release-notes/141',
            'device/bioentry_p2/release-notes/140',
            'device/bioentry_p2/release-notes/131',
            'device/bioentry_p2/release-notes/130',
            'device/bioentry_p2/release-notes/121',
            'device/bioentry_p2/release-notes/120',
            'device/bioentry_p2/release-notes/112',
            'device/bioentry_p2/release-notes/111',
            'device/bioentry_p2/release-notes/110',
            'device/bioentry_p2/release-notes/100',
          ]
        },
      ]
    }
  ],
  bioentryr2: [
    {
      type: 'category',
      label: 'BioEntry R2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/bioentry_r2/index',
      },
      items: [
        'device/bioentry_r2/safety-instructions',
        'device/bioentry_r2/getting-started',
        'device/bioentry_r2/installation',
        'device/bioentry_r2/product-specifications',
        'device/bioentry_r2/regulatory-information',
        'device/bioentry_r2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/bioentry_r2/release-notes/index',
          },
          items: [
            'device/bioentry_r2/release-notes/142',
            'device/bioentry_r2/release-notes/141',
            'device/bioentry_r2/release-notes/140',
            'device/bioentry_r2/release-notes/131',
            'device/bioentry_r2/release-notes/130',
            'device/bioentry_r2/release-notes/120',
            'device/bioentry_r2/release-notes/111',
            'device/bioentry_r2/release-notes/110',
            'device/bioentry_r2/release-notes/100',
          ]
        },
      ]
    }
  ],
  bioentryw2: [
    {
      type: 'category',
      label: 'BioEntry W2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/bioentry_w2/index',
      },
      items: [
        'device/bioentry_w2/safety-instructions',
        'device/bioentry_w2/getting-started',
        'device/bioentry_w2/installation',
        'device/bioentry_w2/product-specifications',
        'device/bioentry_w2/regulatory-information',
        'device/bioentry_w2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/bioentry_w2/release-notes/index',
          },
          items: [
            'device/bioentry_w2/release-notes/184',
            'device/bioentry_w2/release-notes/183',
            'device/bioentry_w2/release-notes/182',
            'device/bioentry_w2/release-notes/181',
            'device/bioentry_w2/release-notes/180',
            'device/bioentry_w2/release-notes/171',
            'device/bioentry_w2/release-notes/170',
            'device/bioentry_w2/release-notes/163',
            'device/bioentry_w2/release-notes/162',
            'device/bioentry_w2/release-notes/161',
            'device/bioentry_w2/release-notes/160',
            'device/bioentry_w2/release-notes/150',
            'device/bioentry_w2/release-notes/141',
            'device/bioentry_w2/release-notes/140',
            'device/bioentry_w2/release-notes/131',
            'device/bioentry_w2/release-notes/130',
            'device/bioentry_w2/release-notes/123',
            'device/bioentry_w2/release-notes/122',
            'device/bioentry_w2/release-notes/121',
            'device/bioentry_w2/release-notes/120',
            'device/bioentry_w2/release-notes/115',
            'device/bioentry_w2/release-notes/114',
            'device/bioentry_w2/release-notes/113',
            'device/bioentry_w2/release-notes/112',
            'device/bioentry_w2/release-notes/111',
            'device/bioentry_w2/release-notes/110',
            'device/bioentry_w2/release-notes/101',
            'device/bioentry_w2/release-notes/100',
          ]
        },
      ],
    },
  ],
  bioentryw2_ul: [
    {
      type: 'category',
      label: 'BioEntry W2 UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/bioentry_w2_ul/index',
      },
      items: [
        'device/bioentry_w2_ul/safety-instructions',
        'device/bioentry_w2_ul/getting-started',
        'device/bioentry_w2_ul/installation',
        'device/bioentry_w2_ul/product-specifications',
        'device/bioentry_w2_ul/regulatory-information',
        'device/bioentry_w2_ul/appendices',
      ],
    },
  ],
  device_manager: [
    {
      type: 'category',
      label: 'Device Manager',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/device_manager/index',
      },
      items: [
        'device/device_manager/getting-started',
        'device/device_manager/initial-setup',
        'device/device_manager/ip-device-settings',
        'device/device_manager/xpd2-settings',
        'device/device_manager/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/device_manager/release-notes/index',
          },
          items: [
            'device/device_manager/release-notes/125',
            'device/device_manager/release-notes/124',
            'device/device_manager/release-notes/123',
            'device/device_manager/release-notes/122',
            'device/device_manager/release-notes/121',
            'device/device_manager/release-notes/120',
            'device/device_manager/release-notes/118',
            'device/device_manager/release-notes/117',
            'device/device_manager/release-notes/116',
            'device/device_manager/release-notes/115',
            'device/device_manager/release-notes/114',
            'device/device_manager/release-notes/113',
            'device/device_manager/release-notes/111',
            'device/device_manager/release-notes/110',
            'device/device_manager/release-notes/100',
          ]
        },
      ]
    }
  ],
  bioentryw3: [
    {
      type: 'category',
      label: 'BioEntry W3',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/bioentry_w3/index',
      },
      items: [
        'device/bioentry_w3/safety-instructions',
        'device/bioentry_w3/getting-started',
        'device/bioentry_w3/installation',
        'device/bioentry_w3/product-specifications',
        'device/bioentry_w3/regulatory-information',
        'device/bioentry_w3/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/bioentry_w3/release-notes/index',
          },
          items: [
            'device/bioentry_w3/release-notes/106',
            'device/bioentry_w3/release-notes/105',
            'device/bioentry_w3/release-notes/104',
            'device/bioentry_w3/release-notes/103',
            'device/bioentry_w3/release-notes/102',
            'device/bioentry_w3/release-notes/101',
            'device/bioentry_w3/release-notes/100',
          ]
        },
      ],
    },
  ],
  biostation3: [
    {
      type: 'category',
      label: 'BioStation 3',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biostation_3/index',
      },
      items: [
        'device/biostation_3/safety-instructions',
        'device/biostation_3/getting-started',
        'device/biostation_3/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/biostation_3/using-device',
          },
          items: [
            'device/biostation_3/admin-menu',
            'device/biostation_3/user',
            'device/biostation_3/authentication',
            'device/biostation_3/settings',
            'device/biostation_3/event-log',
          ],
        },
        'device/biostation_3/troubleshooting',
        'device/biostation_3/product-specifications',
        'device/biostation_3/regulatory-information',
        'device/biostation_3/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/biostation_3/release-notes/index',
          },
          items: [
            'device/biostation_3/release-notes/160',
            'device/biostation_3/release-notes/151',
            'device/biostation_3/release-notes/150',
            'device/biostation_3/release-notes/143',
            'device/biostation_3/release-notes/142',
            'device/biostation_3/release-notes/141',
            'device/biostation_3/release-notes/140',
            'device/biostation_3/release-notes/131',
            'device/biostation_3/release-notes/130',
            'device/biostation_3/release-notes/121',
            'device/biostation_3/release-notes/120',
            'device/biostation_3/release-notes/111',
            'device/biostation_3/release-notes/110',
            'device/biostation_3/release-notes/102',
            'device/biostation_3/release-notes/101',
            'device/biostation_3/release-notes/100',
          ]
        },
      ],
    },
  ],
  biostation3_clue: [
    {
      type: 'category',
      label: 'BioStation 3 CLUe',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biostation_3_clue/index',
      },
      items: [
        'device/biostation_3_clue/safety-instructions',
        'device/biostation_3_clue/getting-started',
        'device/biostation_3_clue/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/biostation_3_clue/using-device',
          },
          items: [
            'device/biostation_3_clue/admin-menu',
            'device/biostation_3_clue/user',
            'device/biostation_3_clue/authentication',
            'device/biostation_3_clue/settings',
            'device/biostation_3_clue/event-log',
          ],
        },
        'device/biostation_3_clue/troubleshooting',
        'device/biostation_3_clue/product-specifications',
        'device/biostation_3_clue/regulatory-information',
        'device/biostation_3_clue/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/biostation_3_clue/release-notes/index',
          },
          items: [
            'device/biostation_3_clue/release-notes/110_clue',
            'device/biostation_3_clue/release-notes/110',
            'device/biostation_3_clue/release-notes/102',
            'device/biostation_3_clue/release-notes/101',
            'device/biostation_3_clue/release-notes/100',
          ]
        },
      ],
    },
  ],
  biostation3_ul: [
    {
      type: 'category',
      label: 'BioStation 3 UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biostation_3_ul/index',
      },
      items: [
        'device/biostation_3_ul/safety-instructions',
        'device/biostation_3_ul/getting-started',
        'device/biostation_3_ul/installation',
        'device/biostation_3_ul/product-specifications',
        'device/biostation_3_ul/regulatory-information',
        'device/biostation_3_ul/appendices',
      ],
    },
  ],
  biostation3max: [
    {
      type: 'category',
      label: 'BioStation 3 Max',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biostation_3_max/index',
      },
      items: [
        'device/biostation_3_max/safety-instructions',
        'device/biostation_3_max/getting-started',
        'device/biostation_3_max/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/biostation_3_max/using-device',
          },
          items: [
            'device/biostation_3_max/admin-menu',
            'device/biostation_3_max/user',
            'device/biostation_3_max/authentication',
            'device/biostation_3_max/settings',
            'device/biostation_3_max/event-log',
          ],
        },
        'device/biostation_3_max/troubleshooting',
        'device/biostation_3_max/product-specifications',
        'device/biostation_3_max/regulatory-information',
        'device/biostation_3_max/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/biostation_3_max/release-notes/index',
          },
          items: [
            'device/biostation_3_max/release-notes/120',
            'device/biostation_3_max/release-notes/110',
            'device/biostation_3_max/release-notes/101',
            'device/biostation_3_max/release-notes/100',
          ]
        },
      ],
    },
  ],
  xpassq2: [
    {
      type: 'category',
      label: 'XPass Q2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xpass_q2/index',
      },
      items: [
        'device/xpass_q2/safety-instructions',
        'device/xpass_q2/getting-started',
        'device/xpass_q2/installation',
        'device/xpass_q2/product-specifications',
        'device/xpass_q2/regulatory-information',
        'device/xpass_q2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/xpass_q2/release-notes/index',
          },
          items: [
            'device/xpass_q2/release-notes/102',
            'device/xpass_q2/release-notes/101',
            'device/xpass_q2/release-notes/100',
          ]
        },
      ],
    },
  ],
  vionyx: [
    {
      type: 'category',
      label: 'ViOnyx',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/vionyx/index',
      },
      items: [
        'device/vionyx/safety-instructions',
        'device/vionyx/getting-started',
        'device/vionyx/installation',
        'device/vionyx/web-server-settings',
        'device/vionyx/maintenance',
        'device/vionyx/troubleshooting',
        'device/vionyx/product-specifications',
        'device/vionyx/regulatory-information',
        'device/vionyx/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/vionyx/release-notes/index',
          },
          items: [
            'device/vionyx/release-notes/110',
            'device/vionyx/release-notes/101',
            'device/vionyx/release-notes/100',
          ]
        },
      ],
    },
  ],
  biostation2a: [
    {
      type: 'category',
      label: 'BioStation 2a',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biostation_2a/index',
      },
      items: [
        'device/biostation_2a/safety-instructions',
        'device/biostation_2a/getting-started',
        'device/biostation_2a/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/biostation_2a/using-device',
          },
          items: [
            'device/biostation_2a/admin-menu',
            'device/biostation_2a/user',
            'device/biostation_2a/authentication',
            'device/biostation_2a/settings',
            'device/biostation_2a/event-log',
          ],
        },
        'device/biostation_2a/troubleshooting',
        'device/biostation_2a/product-specifications',
        'device/biostation_2a/regulatory-information',
        'device/biostation_2a/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/biostation_2a/release-notes/index',
          },
          items: [
            'device/biostation_2a/release-notes/125',
            'device/biostation_2a/release-notes/124',
            'device/biostation_2a/release-notes/123',
            'device/biostation_2a/release-notes/122',
            'device/biostation_2a/release-notes/121',
            'device/biostation_2a/release-notes/120',
            'device/biostation_2a/release-notes/111',
            'device/biostation_2a/release-notes/110',
            'device/biostation_2a/release-notes/100',
          ]
        },
      ],
    },
  ],
  bioliten2: [
    {
      type: 'category',
      label: 'BioLite N2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biolite_n2/index',
      },
      items: [
        'device/biolite_n2/safety-instructions',
        'device/biolite_n2/getting-started',
        'device/biolite_n2/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/biolite_n2/using-device',
          },
          items: [
            'device/biolite_n2/admin-menu',
            'device/biolite_n2/user',
            'device/biolite_n2/authentication',
            'device/biolite_n2/settings',
            'device/biolite_n2/event-log',
          ],
        },
        'device/biolite_n2/troubleshooting',
        'device/biolite_n2/product-specifications',
        'device/biolite_n2/regulatory-information',
        'device/biolite_n2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/biolite_n2/release-notes/index',
          },
          items: [
            'device/biolite_n2/release-notes/172',
            'device/biolite_n2/release-notes/171',
            'device/biolite_n2/release-notes/170',
            'device/biolite_n2/release-notes/162',
            'device/biolite_n2/release-notes/161',
            'device/biolite_n2/release-notes/160',
            'device/biolite_n2/release-notes/150',
            'device/biolite_n2/release-notes/142',
            'device/biolite_n2/release-notes/141',
            'device/biolite_n2/release-notes/140',
            'device/biolite_n2/release-notes/132',
            'device/biolite_n2/release-notes/131',
            'device/biolite_n2/release-notes/130',
            'device/biolite_n2/release-notes/120',
            'device/biolite_n2/release-notes/110',
            'device/biolite_n2/release-notes/102',
            'device/biolite_n2/release-notes/101',
            'device/biolite_n2/release-notes/100',
          ]
        },
      ],
    },
  ],
  bioliten2_clue: [
    {
      type: 'category',
      label: 'BioLite N2 CLUe',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biolite_n2_clue/index',
      },
      items: [
        'device/biolite_n2_clue/safety-instructions',
        'device/biolite_n2_clue/getting-started',
        'device/biolite_n2_clue/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/biolite_n2_clue/using-device',
          },
          items: [
            'device/biolite_n2_clue/admin-menu',
            'device/biolite_n2_clue/user',
            'device/biolite_n2_clue/authentication',
            'device/biolite_n2_clue/settings',
            'device/biolite_n2_clue/event-log',
          ],
        },
        'device/biolite_n2_clue/troubleshooting',
        'device/biolite_n2_clue/product-specifications',
        'device/biolite_n2_clue/regulatory-information',
        'device/biolite_n2_clue/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/biolite_n2_clue/release-notes/index',
          },
          items: [
            'device/biolite_n2_clue/release-notes/160_clue',
            'device/biolite_n2_clue/release-notes/160',
            'device/biolite_n2_clue/release-notes/150',
            'device/biolite_n2_clue/release-notes/142',
            'device/biolite_n2_clue/release-notes/141',
            'device/biolite_n2_clue/release-notes/140',
            'device/biolite_n2_clue/release-notes/132',
            'device/biolite_n2_clue/release-notes/131',
            'device/biolite_n2_clue/release-notes/130',
            'device/biolite_n2_clue/release-notes/120',
            'device/biolite_n2_clue/release-notes/110',
            'device/biolite_n2_clue/release-notes/102',
            'device/biolite_n2_clue/release-notes/101',
            'device/biolite_n2_clue/release-notes/100',
          ]
        },
      ],
    },
  ],
  bioliten2_ul: [
    {
      type: 'category',
      label: 'BioLite N2 UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/biolite_n2_ul/index',
      },
      items: [
        'device/biolite_n2_ul/safety-instructions',
        'device/biolite_n2_ul/getting-started',
        'device/biolite_n2_ul/installation',
        'device/biolite_n2_ul/product-specifications',
        'device/biolite_n2_ul/regulatory-information',
        'device/biolite_n2_ul/appendices',
      ],
    },
  ],
  xpass2: [
    {
      type: 'category',
      label: 'XPass 2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xpass_2/index',
      },
      items: [
        'device/xpass_2/safety-instructions',
        'device/xpass_2/getting-started',
        'device/xpass_2/installation',
        'device/xpass_2/product-specifications',
        'device/xpass_2/regulatory-information',
        'device/xpass_2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/xpass_2/release-notes/index',
          },
          items: [
            'device/xpass_2/release-notes/161',
            'device/xpass_2/release-notes/153',
            'device/xpass_2/release-notes/152',
            'device/xpass_2/release-notes/151',
            'device/xpass_2/release-notes/150',
            'device/xpass_2/release-notes/143',
            'device/xpass_2/release-notes/142',
            'device/xpass_2/release-notes/141',
            'device/xpass_2/release-notes/132',
            'device/xpass_2/release-notes/131',
            'device/xpass_2/release-notes/124',
            'device/xpass_2/release-notes/123',
            'device/xpass_2/release-notes/122',
            'device/xpass_2/release-notes/121',
            'device/xpass_2/release-notes/120',
            'device/xpass_2/release-notes/110',
            'device/xpass_2/release-notes/100',
          ]
        },
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: 'CLUe 릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/xpass_2/release-notes-clue/index',
          },
          items: [
            'device/xpass_2/release-notes-clue/142_clue',
            'device/xpass_2/release-notes-clue/142',
            'device/xpass_2/release-notes-clue/141',
            'device/xpass_2/release-notes-clue/132',
            'device/xpass_2/release-notes-clue/131',
            'device/xpass_2/release-notes-clue/124',
            'device/xpass_2/release-notes-clue/123',
            'device/xpass_2/release-notes-clue/122',
            'device/xpass_2/release-notes-clue/121',
            'device/xpass_2/release-notes-clue/120',
            'device/xpass_2/release-notes-clue/110',
            'device/xpass_2/release-notes-clue/100',
          ]
        },
      ],
    },
  ],
  xpass2_ul: [
    {
      type: 'category',
      label: 'XPass 2 UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xpass_2_ul/index',
      },
      items: [
        'device/xpass_2_ul/safety-instructions',
        'device/xpass_2_ul/getting-started',
        'device/xpass_2_ul/installation',
        'device/xpass_2_ul/product-specifications',
        'device/xpass_2_ul/regulatory-information',
        'device/xpass_2_ul/appendices',
      ],
    },
  ],
  xpass_2a: [
    {
      type: 'category',
      label: 'XPass 2a',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xpass_2a/index',
      },
      items: [
        'device/xpass_2a/safety-instructions',
        'device/xpass_2a/getting-started',
        'device/xpass_2a/installation',
        'device/xpass_2a/product-specifications',
        'device/xpass_2a/regulatory-information',
        'device/xpass_2a/appendices',
      ],
    },
  ],
  xpassd2: [
    {
      type: 'category',
      label: 'XPass D2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xpass_d2/index',
      },
      items: [
        'device/xpass_d2/safety-instructions',
        'device/xpass_d2/getting-started',
        'device/xpass_d2/installation',
        'device/xpass_d2/product-specifications',
        'device/xpass_d2/regulatory-information',
        'device/xpass_d2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/xpass_d2/release-notes/index',
          },
          items: [
            'device/xpass_d2/release-notes/185',
            'device/xpass_d2/release-notes/184',
            'device/xpass_d2/release-notes/183',
            'device/xpass_d2/release-notes/182',
            'device/xpass_d2/release-notes/181',
            'device/xpass_d2/release-notes/180',
            'device/xpass_d2/release-notes/172',
            'device/xpass_d2/release-notes/171',
            'device/xpass_d2/release-notes/170',
            'device/xpass_d2/release-notes/160',
            'device/xpass_d2/release-notes/150',
            'device/xpass_d2/release-notes/142',
            'device/xpass_d2/release-notes/141',
            'device/xpass_d2/release-notes/140',
          ]
        },
      ],
    },
  ],
  xpassd2_ul: [
    {
      type: 'category',
      label: 'XPass D2 UL',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xpass_d2_ul/index',
      },
      items: [
        'device/xpass_d2_ul/safety-instructions',
        'device/xpass_d2_ul/getting-started',
        'device/xpass_d2_ul/installation',
        'device/xpass_d2_ul/product-specifications',
        'device/xpass_d2_ul/regulatory-information',
        'device/xpass_d2_ul/appendices',
      ],
    },
  ],
  xpasss2: [
    {
      type: 'category',
      label: 'XPass S2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xpass_s2/index',
      },
      items: [
        'device/xpass_s2/safety-instructions',
        'device/xpass_s2/getting-started',
        'device/xpass_s2/installation',
        'device/xpass_s2/product-specifications',
        'device/xpass_s2/regulatory-information',
        'device/xpass_s2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/xpass_s2/release-notes/index',
          },
          items: [
            'device/xpass_s2/release-notes/244',
            'device/xpass_s2/release-notes/243',
            'device/xpass_s2/release-notes/242',
            'device/xpass_s2/release-notes/241',
            'device/xpass_s2/release-notes/240',
            'device/xpass_s2/release-notes/231',
            'device/xpass_s2/release-notes/230',
            'device/xpass_s2/release-notes/226',
            'device/xpass_s2/release-notes/225',
            'device/xpass_s2/release-notes/223',
            'device/xpass_s2/release-notes/221',
            'device/xpass_s2/release-notes/220',
            'device/xpass_s2/release-notes/213',
            'device/xpass_s2/release-notes/212',
            'device/xpass_s2/release-notes/202',
          ]
        },
      ],
    },
  ],
  xstation2: [
    {
      type: 'category',
      label: 'X-Station 2',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xstation_2/index',
      },
      items: [
        'device/xstation_2/safety-instructions',
        'device/xstation_2/getting-started',
        'device/xstation_2/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/xstation_2/using-device',
          },
          items: [
            'device/xstation_2/admin-menu',
            'device/xstation_2/user',
            'device/xstation_2/authentication',
            'device/xstation_2/settings',
            'device/xstation_2/event-log',
          ],
        },
        'device/xstation_2/troubleshooting',
        'device/xstation_2/product-specifications',
        'device/xstation_2/regulatory-information',
        'device/xstation_2/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/xstation_2/release-notes/index',
          },
          items: [
            'device/xstation_2/release-notes/143',
            'device/xstation_2/release-notes/142',
            'device/xstation_2/release-notes/141',
            'device/xstation_2/release-notes/140',
            'device/xstation_2/release-notes/132',
            'device/xstation_2/release-notes/131',
            'device/xstation_2/release-notes/130',
            'device/xstation_2/release-notes/123',
            'device/xstation_2/release-notes/122',
            'device/xstation_2/release-notes/121',
            'device/xstation_2/release-notes/120',
            'device/xstation_2/release-notes/114',
            'device/xstation_2/release-notes/113',
            'device/xstation_2/release-notes/112',
            'device/xstation_2/release-notes/111',
            'device/xstation_2/release-notes/110',
            'device/xstation_2/release-notes/103',
            'device/xstation_2/release-notes/102',
            'device/xstation_2/release-notes/101',
            'device/xstation_2/release-notes/100',
          ]
        },
      ],
    },
  ],
  xstation2_clue: [
    {
      type: 'category',
      label: 'X-Station 2 CLUe',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/xstation_2_clue/index',
      },
      items: [
        'device/xstation_2_clue/safety-instructions',
        'device/xstation_2_clue/getting-started',
        'device/xstation_2_clue/installation',
        {
          type: 'category',
          label: '사용하기',
          link: {
            type: 'doc',
            id: 'device/xstation_2_clue/using-device',
          },
          items: [
            'device/xstation_2_clue/admin-menu',
            'device/xstation_2_clue/user',
            'device/xstation_2_clue/authentication',
            'device/xstation_2_clue/settings',
            'device/xstation_2_clue/event-log',
          ],
        },
        'device/xstation_2_clue/troubleshooting',
        'device/xstation_2_clue/product-specifications',
        'device/xstation_2_clue/regulatory-information',
        'device/xstation_2_clue/appendices',
        {
          type: 'html',
          value: '<hr />'
        },
        {
          type: 'category',
          label: '릴리스 노트',
          link: {
            type: 'doc',
            id: 'device/xstation_2_clue/release-notes/index',
          },
          items: [
            'device/xstation_2_clue/release-notes/121_clue_260125',
            'device/xstation_2_clue/release-notes/121_clue',
            'device/xstation_2_clue/release-notes/121',
            'device/xstation_2_clue/release-notes/120',
            'device/xstation_2_clue/release-notes/114',
            'device/xstation_2_clue/release-notes/113',
            'device/xstation_2_clue/release-notes/112',
            'device/xstation_2_clue/release-notes/111',
            'device/xstation_2_clue/release-notes/110',
            'device/xstation_2_clue/release-notes/103',
            'device/xstation_2_clue/release-notes/102',
            'device/xstation_2_clue/release-notes/101',
            'device/xstation_2_clue/release-notes/100',
          ]
        },
      ],
    },
  ],
  corestation_setup_manager: [
    {
      type: 'category',
      label: 'CoreStation Setup Manager',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'device/corestation_setup_manager/index',
      },
      items: [
        'device/corestation_setup_manager/getting-started',
        'device/corestation_setup_manager/initial-setup',
        'device/corestation_setup_manager/configuration',
        'device/corestation_setup_manager/monitoring',
        'device/corestation_setup_manager/settings',
        'device/corestation_setup_manager/appendices'
      ]
    }
  ],
  genetec: [
    {
      type: 'category',
      label: 'Genetec',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'integration/genetec/index',
      },
      items: [
        'integration/genetec/installation',
        'integration/genetec/system-management',
        'integration/genetec/cardholder-management',
        'integration/genetec/appendices'
      ]
    }
  ],
  gallagher: [
    {
      type: 'category',
      label: 'Gallagher',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'integration/gallagher/index',
      },
      items: [
        'integration/gallagher/purpose',
        'integration/gallagher/introduction',
        'integration/gallagher/installation',
        'integration/gallagher/configuration',
        'integration/gallagher/integration-gallagher',
        'integration/gallagher/troubleshooting'
      ]
    }
  ],
  software_house: [
    {
      type: 'category',
      label: 'Software House',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'integration/ccure/software-house-index',
      },
      items: [
        {
          type: 'link',
          label: 'C•CURE Middleware',
          description: getLocalizedConfigValue('ccureMiddlewareDescription'),
          href: '/integration/ccure/',
        },
        {
          type: 'link',
          label: 'Suprema Device Hub (C•CURE Connector)',
          description: getLocalizedConfigValue('supremaDeviceHubDescription'),
          href: '/integration/ccure/device_hub/',
        }
      ]
    }
  ],
  ccure: [
    {
      type: 'category',
      label: 'C•CURE Middleware',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'integration/ccure/index',
      },
      items: [
        'integration/ccure/getting-started',
        'integration/ccure/installation',
        'integration/ccure/enrolling-biometrics',
      //   'integration/ccure/troubleshooting',
        'integration/ccure/appendices'
      ]
    }
  ],
  device_hub: [
    {
      type: 'category',
      label: 'Suprema Device Hub (C•CURE Connector)',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'integration/ccure/device_hub/index',
      },
      items: [
        {
          type: 'category',
          label: 'Admin Guide (Desktop Client)',
          link: {
            type: 'doc',
            id: 'integration/ccure/device_hub/admin_guide/introduction',
          },
          items: [
            'integration/ccure/device_hub/admin_guide/getting-started',
            'integration/ccure/device_hub/admin_guide/dashboard',
            'integration/ccure/device_hub/admin_guide/devices',
            'integration/ccure/device_hub/admin_guide/users',
            'integration/ccure/device_hub/admin_guide/connectors-and-licensing',
            'integration/ccure/device_hub/admin_guide/monitoring',
            'integration/ccure/device_hub/admin_guide/settings',
            'integration/ccure/device_hub/admin_guide/account',
            'integration/ccure/device_hub/admin_guide/appendix',
          ]
        },
        {
          type: 'category',
          label: 'Installation Guide',
          link: {
            type: 'doc',
            id: 'integration/ccure/device_hub/connector/ig-introduction',
          },
          items: [
            'integration/ccure/device_hub/connector/ig-installation',
            'integration/ccure/device_hub/connector/ig-post-installation',
            'integration/ccure/device_hub/connector/ig-appendix',
          ]
        },
        {
          type: 'category',
          label: 'User Manual',
          link: {
            type: 'doc',
            id: 'integration/ccure/device_hub/connector/ug-overview',
          },
          items: [
            'integration/ccure/device_hub/connector/ug-sign-in',
            'integration/ccure/device_hub/connector/ug-devices-and-settings',
            'integration/ccure/device_hub/connector/ug-personnel-credentials',
            'integration/ccure/device_hub/connector/ug-device-hub-ui-not-available',
            'integration/ccure/device_hub/connector/ug-add-card-to-ccure',
            'integration/ccure/device_hub/connector/ug-card-type-examples',
          ]
        }
      ]
    }
  ],
  milestone: [
    {
      type: 'category',
      label: 'Milestone',
      collapsed: false,
      collapsible: false,
      className: 'p-title',
      link: {
        type: 'doc',
        id: 'integration/milestone/index',
      },
      items: [
        'integration/milestone/introduction',
        'integration/milestone/installation',
        'integration/milestone/configuration',
        'integration/milestone/synchronization',
        'integration/milestone/troubleshooting',
        'integration/milestone/appendices'
      ]
    }
  ]
};

//   Preview가 아니면 조건부 사이드바 제거 (빌드 최적화)
  if (!preview) {
    delete sidebars.xpass_2a;
  }
  
  return sidebars;
}

export default createSidebars(isPreview);