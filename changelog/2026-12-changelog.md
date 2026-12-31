---
title: 2026년 12월
description: 2026년 12월 Suprema Docs 주요 업데이트 내역을 제공합니다.
slug: 2026-12-changelog
date: 2026-12-31T09:00
---

12월 **Suprema Docs**에서는 원하는 문서를 더 쉽고 빠르게 찾을 수 있도록 **홈 화면을 개편**하고, 슈프리마 제품의 문서를 한곳에 모은 **제품 디렉터리**를 새로 공개했습니다. 이와 함께 **BioStar Air** 2.14 버전에 맞춰 OpenEye 연동, 경비 구역, API 크리덴셜 가이드를 추가하고, C•CURE 9000 연동을 위한 **Suprema Device Hub** 가이드를 새로 공개했으며 기존의 Knowledge Base를 폐쇄하고 **BioStar 2 기술 자료**와 **공통 기술 자료**를 Suprema Docs에서 새롭게 공개했습니다. 또한 **CLUe** 장치 셀프 등록 방법을 추가하고, **BioStation 3**와 **BioEntry W3**의 펌웨어 릴리스 노트를 공개했습니다.

![Suprema Docs 26.12 Changelogs](/img/changelogs/changelogs-202612.png)

{/*truncate*/}

## 홈 화면 개편

원하는 문서를 더 쉽고 빠르게 찾을 수 있도록 **Suprema Docs**의 홈 화면을 개편했습니다.

![Suprema Docs 홈 화면](/img/changelogs/changelog-2612-home.png)

* **왼쪽 메뉴**: 플랫폼, 장치, 인테그레이션, 개발자 센터, 앱·도구의 문서를 홈 화면에서 바로 찾아 이동할 수 있습니다. 문서 페이지의 왼쪽 메뉴에는 홈이나 제품 디렉터리로 돌아가는 링크를 추가했습니다.

* **제품 디렉터리**: 슈프리마 제품의 문서를 한곳에 모은 [제품 디렉터리](/products)를 새로 공개했습니다. 제품 이름으로 검색하거나 분류와 인증 방식으로 필터링하여 필요한 제품을 찾을 수 있습니다.

  ![제품 디렉터리](/img/changelogs/changelog-2612-product-directory.png)

* **AI 어시스턴트와 함께 보기**: ChatGPT, Claude, Perplexity, Gemini를 열어 슈프리마 문서를 바탕으로 질문할 수 있습니다.

* **새 소식 및 자주 찾는 문서**: 최근 업데이트된 문서와 자주 찾는 문서를 홈 화면에서 바로 확인할 수 있습니다.

* **How-to Articles**: 제품 활용 가이드의 이름을 [How-to Articles](/how-to/)로 변경했습니다.

## 플랫폼

### BioStar X

* [인증 설정하기](/platform/biostar_x/settings-device-details-auth)

  * [얼굴 인증 설정](/platform/biostar_x/settings-device-details-auth#faceDetectionSettings): **얼굴 검출 설정** 및 **작동 모드** 옵션의 지원 장치에 BioEntry W3 추가

  * [다중 얼굴 인증](/platform/biostar_x/settings-device-details-auth#multiFaceAuth): 옵션 사용 시 근태 이벤트 등록 제한과 출퇴근 시간 관리 방법 안내 추가

  * [인증 방법 설정](/platform/biostar_x/settings-device-details-auth#howToAuth): 장치가 잠긴 상태에서 **인증 실패 잠금** 설정을 변경할 때의 동작 안내 업데이트

### BioStar Air

* [BioStar Air 릴리스 노트](/platform/biostar_air/release-notes/bsair-release-notes#2140): 2.14.0 버전 릴리스 노트 추가

#### 새 문서

* [OpenEye VMS 연동하기](/platform/biostar_air/openeye-vms-integration): 출입 이벤트의 녹화 영상을 OpenEye에서 재생하고 차량 번호판 인식(LPR)으로 게이트를 여는 방법 안내

* 경비 구역

  * [경비 구역 관리하기](/platform/biostar_air/manage-intrusion-zone): 알람 패널과 연동하는 경비 구역을 구성하고 경비 설정 및 해제 권한과 방식을 지정하는 방법 안내

  * [알람 패널과 CS-20 배선하기](/platform/biostar_air/wiring-alarm-panel-to-cs20): 알람 패널에 맞는 제어 방식을 선택하고 CoreStation 20에 배선하는 방법 안내

  * [장치로 경비 설정 및 해제하기](/platform/biostar_air/arm-disarm-alarm-with-reader): 장치와 RFID 카드로 경비를 설정하거나 해제하는 방법 안내

* [API 크리덴셜 관리하기](/platform/biostar_air/site-api-credentials): 외부 시스템 연동에 사용할 API 키를 발급하고 권한 범위, 유효 기간, IP 허용 목록을 설정하는 방법 안내

* [인텔리전트 장치에 슬레이브 장치 추가하기](/platform/biostar_air/add-secondary-device-to-reader): 마스터 장치와 슬레이브 장치의 지원 조합 및 RS-485 연결 구성 방법 안내

* [키패드 PIN 인증이 작동하지 않아요](/platform/biostar_air/troubleshooting-keypad-pin-authentication): 카드 없이 PIN만으로 출입하도록 설정하는 방법과 PIN 인증 실패 시 확인할 항목 안내

#### 문서 업데이트

* [API 인증하기](/platform/biostar_air/api-authentication#api-key-authentication): API 키로 액세스 토큰을 발급받는 방법과 관리자 계정 인증에서 전환하는 방법 추가

* [사용자 관리 API 사용하기](/platform/biostar_air/api-user-management#sample-application): Python 샘플 코드를 API 키 인증 방식으로 변경

* [지원 장치](/platform/biostar_air/access-control-hardware-compatibility): XPass 2(MAPB), X-Station 2(APB), CoreStation 20(CS-20P) 모델 및 알람 패널 추가

* [장치 및 패널 설정 옵션 안내](/platform/biostar_air/device-info-settings): RS-485, 무선 LAN, QR/바코드 설정 안내 추가 및 업데이트

* [등록된 엣지 장치 관리하기](/platform/biostar_air/managing-registered-devices#device-connection-status): 장치 연결 상태 아이콘과 설명 업데이트

* [추가 기능 설정하기](/platform/biostar_air/site-additional-settings): 비디오 서비스 선택 옵션 추가 및 QR 코드 리더기 설정 위치 변경 안내

* [알림 및 리포트 설정하기](/platform/biostar_air/settings-alert-report#eventLog): 경비 구역 이벤트의 실시간 알림 안내 추가

### CLUe

* [장치 추가하기](/platform/clue/add-device): 설치 담당자가 현장에서 장치를 공간에 직접 등록하는 **장치 셀프 등록** 방법 추가

* [장치 등록하기](/platform/clue/branch-device-registration): 브랜치 관리자가 CLUe 포털에서 장치를 등록하고 공간에 할당하는 방법을 별도 문서로 분리

## 장치

### 장치 업데이트

* 다음 장치의 설치 가이드에 틸팅 브래킷 설치 전 벽걸이용 브래킷 버전을 확인하는 안내 추가

  * [BioEntry W3](/device/bioentry_w3/installation)

  * [BioStation 3](/device/biostation_3/installation)

* [ViOnyx 웹 서버](/device/vionyx_webserver/)

  * [라이브 영상 보기](/device/vionyx_webserver/live-basic): 화면 확대 배율 정보 수정

  * [오디오 클립 업로드하기](/device/vionyx_webserver/upload-audio-clips): 지원하는 오디오 샘플레이트 정보 수정

### 릴리스 노트

* [BioEntry W3](/device/bioentry_w3/release-notes/106): 1.0.6 버전 릴리스 노트 추가

* [BioStation 3](/device/biostation_3/release-notes/160): 1.6.0 버전 릴리스 노트 추가

## How-to Articles

### BioStar 2 기술 자료

[BioStar 2 기술 자료](/how-to/bs2_technical_resources/)를 새로 공개했습니다. BioStar 2를 설치하고 설정하고 운영하는 데 필요한 문서를 주제별로 확인할 수 있습니다.

* [기능별 사용 가이드](/how-to/bs2_technical_resources/feature_guides/): BioStar 2의 기본 개념, 시스템 구성, API를 사용한 통합 개발 방법 안내

* [기술 가이드](/how-to/bs2_technical_resources/technical_guides/): 페일오버 시스템의 개념과 장치 설치 및 비주얼 페이스 등록 방법 안내

* [기술 백서](/how-to/bs2_technical_resources/white_paper/): 모바일 카드, FaceStation 2, 근태 관리 시스템, BioStar 2 API 소개

* [응용 노트](/how-to/bs2_technical_resources/application_note/): 엘리베이터 설정 방법과 DM-20 배선 예시 안내

* [보안 관련 안내](/how-to/bs2_technical_resources/security/): BioStar 2 서버와 웹 통신을 보호하는 방법 안내

### 공통 기술 자료

[공통 기술 자료](/how-to/common_technical_resources/)를 새로 공개했습니다. 슈프리마 제품에 공통으로 적용되는 정보를 확인할 수 있습니다.

* [얼굴 인증 가이드라인](/how-to/common_technical_resources/face-auth-guide)

* [슈프리마 제품의 청소 및 소독 방법](/how-to/common_technical_resources/product-cleaning-disinfection)

* [RS-485 배선 가이드](/how-to/common_technical_resources/rs485-wiring-guide)

* [릴레이의 올바른 사용법](/how-to/common_technical_resources/relay-usage-guide)

## 인테그레이션

### 신규 인테그레이션

BioStar 없이 슈프리마 장치를 **C•CURE 9000**에 직접 연결하는 **Suprema Device Hub (C•CURE Connector)** 문서를 새로 공개했습니다.

* [Suprema Device Hub (C•CURE Connector)](/integration/ccure/device_hub/)

  * [Admin Guide](/integration/ccure/device_hub/admin_guide/introduction): Device Hub Desktop Client로 장치, 사용자, 크리덴셜, 라이선스를 관리하는 방법 안내

  * [Installation Guide](/integration/ccure/device_hub/connector/ig-introduction): C•CURE Connector for Device Hub의 설치 및 설정 방법 안내

  * [User Manual](/integration/ccure/device_hub/connector/ug-overview): C•CURE 9000에서 장치를 관리하고 크리덴셜을 등록하는 방법 안내

## Developer

[ViOnyx AI Camera API 업데이트](/developer/vionyx)

<details>
<summary>Added Endpoint</summary>

* `GET /health/live`
* `GET /health/ready`
* `GET /ai-events/common-areas`
* `GET /channels/{channel_id}/rtsp-overlay`
* `PUT /channels/{channel_id}/rtsp-overlay`
* `GET /settings/camera/heater`
* `PUT /settings/camera/heater`
* `GET /onvif/mode`
* `PUT /onvif/mode`
* `GET /ai-events/{ai_event_id}/counts`
* `POST /ai-events/{ai_event_id}/counts/{unit_id}/reset`
* `GET /ai-events/{ai_event_id}/valid`
* `GET /schedules`
* `POST /schedules`
* `GET /schedules/{schedule_id}`
* `PUT /schedules/{schedule_id}`
* `DELETE /schedules/{schedule_id}`
* `GET /schedules/id-suggestions/next`
* `POST /users/bulk-enroll`
* `POST /users/bulk-enroll-jobs`
* `GET /users/bulk-enroll-jobs/{job_id}`
* `GET /users/id-suggestions/next`
* `GET /users/voice-capacity`
* `PUT /users/{user_id}/voice`
* `DELETE /users/{user_id}/voice`
* `POST /users/{user_id}/voice/play`
* `POST /users/{user_id}/voice/stop`
* `GET /access-control/door-status`
* `GET /access-control/doors`
* `POST /access-control/doors`
* `GET /access-control/doors/{door_id}`
* `PUT /access-control/doors/{door_id}`
* `DELETE /access-control/doors/{door_id}`
* `GET /access-control/doors/{door_id}/valid`
* `GET /access-control/access-levels`
* `POST /access-control/access-levels`
* `GET /access-control/access-levels/{access_level_id}`
* `PUT /access-control/access-levels/{access_level_id}`
* `DELETE /access-control/access-levels/{access_level_id}`
* `GET /access-control/access-levels/{access_level_id}/users`
* `POST /access-control/access-levels/{access_level_id}/users`
* `PUT /access-control/access-levels/{access_level_id}/users`
* `DELETE /access-control/access-levels/{access_level_id}/users/{user_id}`
* `GET /users/{user_id}/access-levels`
* `POST /users/{user_id}/access-levels`
* `PUT /users/{user_id}/access-levels`
* `DELETE /users/{user_id}/access-levels/{access_level_id}`
* `GET /access-control/door-trigger-bindings`
* `POST /access-control/door-trigger-bindings`
* `GET /access-control/door-trigger-bindings/{binding_id}`
* `PUT /access-control/door-trigger-bindings/{binding_id}`
* `DELETE /access-control/door-trigger-bindings/{binding_id}`
* `GET /access-control/door-rules`
* `POST /access-control/door-rules`
* `GET /access-control/door-rules/{rule_id}`
* `PUT /access-control/door-rules/{rule_id}`
* `PATCH /access-control/door-rules/{rule_id}`
* `DELETE /access-control/door-rules/{rule_id}`
* `GET /access-control/apply/status`
* `POST /access-control/apply`
* `GET /access-control/access-levels/id-suggestions/next`
* `GET /access-control/doors/id-suggestions/next`
* `PATCH /ai-events/{ai_event_id}/counting-areas/{counting_area_id}/count-label-position`
* `GET /system/rs485/slaves`
* `GET /system/rs485/slaves/search`
* `GET /system/rs485/slaves/{serial_number}`
* `DELETE /system/rs485/slaves/{serial_number}`
* `GET /system/rs485/slaves/{serial_number}/firmware`
* `POST /system/rs485/slaves/{serial_number}/firmware`
* `PUT /relay-ports/{relay_port_id}/idle-state`
* `GET /input-ports`
* `GET /input-ports/{input_port_id}`
* `PUT /input-ports/{input_port_id}/idle-state`
* `GET /settings/unauth-image-save`
* `PUT /settings/unauth-image-save`
* `GET /track-meta`
* `PUT /track-meta`
* `GET /track-meta/download`
* `GET /track-meta/site-snapshot`
* `PUT /track-meta/site-snapshot`
* `POST /track-meta/site-snapshot/dry-run`

</details>

<details>
<summary>Updated Endpoint</summary>

* `GET /capabilities`
* `GET /ai-events/area-of-interest`
* `PUT /channels/{channel_id}`
* `PATCH /channels/{channel_id}`
* `GET /channels/{channel_id}/{profile}/capture`
* `GET /settings/camera`
* `PATCH /settings/camera`
* `POST /settings/camera/reset`
* `PUT /settings/privacy-overlay`
* `PATCH /settings/privacy-overlay`
* `GET /system/network`
* `PATCH /system/network`
* `PATCH /system/datetime`
* `POST /ai-events`
* `GET /ai-events`
* `GET /ai-events/{ai_event_id}`
* `PUT /ai-events/{ai_event_id}`
* `DELETE /ai-events/{ai_event_id}`
* `POST /rules`
* `GET /rules`
* `PUT /rules/{rule_id}`
* `PATCH /rules/{rule_id}`
* `GET /users`
* `POST /users`
* `POST /users/search-by-face`
* `GET /users/next-user-id`
* `PUT /users/{user_id}`
* `PATCH /users/{user_id}`
* `DELETE /users/{user_id}`
* `DELETE /users/`
* `GET /system/device/licenses`
* `POST /system/device/firmware/upload/init`
* `PUT /system/device/firmware/upload/{upload_id}/chunk/{index}`
* `POST /system/device/firmware/upload/{upload_id}/complete`
* `POST /system/device/config-reset`
* `POST /system/device/factory-reset`
* `POST /system/audio/clips`
* `DELETE /system/audio/clips/{audio_clip_id}`
* `POST /system/account/members`
* `PATCH /system/account/members/{account_id}`
* `DELETE /system/account/members/{account_id}`
* `PATCH /system/account/members/{account_id}/password`
* `GET /system/logs`
* `GET /system/logs/count`
* `GET /system/logs/types`
* `GET /system/logs/{log_id}`
* `GET /system/logs/export`
* `GET /system/logs/download`
* `GET /relay-ports`
* `GET /relay/state`
* `POST /relay/open`
* `POST /relay/lock`
* `POST /relay/unlock`
* `POST /relay/release`
* `GET /settings/face`
* `GET /integration/tunnel`
* `PATCH /integration/tunnel`
* `POST /channels/{channel_id}/eptz`
* `PATCH /settings/user-auto-enroll`
* `GET /settings/rtsp-transport`
* `PATCH /settings/rtsp-transport`

</details>

<details>
<summary>Deleted Endpoint</summary>

* `GET /integration/3rd/clue`
* `PATCH /integration/3rd/clue`

</details>
