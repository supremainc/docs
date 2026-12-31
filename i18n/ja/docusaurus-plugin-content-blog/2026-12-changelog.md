---
title: December 2026
description: Provides the major update history for Suprema Docs in December 2026.
slug: 2026-12-changelog
date: 2026-12-31T09:00
---

December brings plenty of news to **Suprema Docs**. We've **redesigned the home page** to help you find the documents you need more easily and quickly, and launched the **Product Directory**, which brings the documentation for all Suprema products together in one place. In line with **BioStar Air** version 2.14, we've added guides on OpenEye integration, intrusion zones, and API credentials. We've also newly published the **Suprema Device Hub** guide for C•CURE 9000 integration, closed the existing Knowledge Base, and published **BioStar 2 Technical Resources** and **Common Technical Resources** on Suprema Docs. In addition, we've added how to self-register **CLUe** devices and published firmware release notes for **BioStation 3** and **BioEntry W3**.

![Suprema Docs 26.12 Changelogs](/img/changelogs/changelogs-202612.png)

{/*truncate*/}

## Home Page Redesign

We've redesigned the **Suprema Docs** home page to help you find the documents you need more easily and quickly.

![Suprema Docs home page](/img/changelogs/changelog-2612-home_en.png)

* **Left menu**: You can now find and open documents for platforms, devices, integrations, the Developer Center, and apps and tools directly from the home page. We've also added links to the left menu of document pages that take you back to the home page or the Product Directory.

* **Product Directory**: We've launched the [Product Directory](/products), which brings the documentation for Suprema products together in one place. You can search by product name or filter by category and authentication method to find the product you need.

  ![Product Directory](/img/changelogs/changelog-2612-product-directory_en.png)

* **Use with an AI Assistant**: You can open ChatGPT, Claude, Perplexity, or Gemini and ask questions based on Suprema documentation.

* **What's New and Popular Documents**: You can check recently updated documents and popular documents directly on the home page.

* **How-to Articles**: The Korean version of this section has also been renamed to [How-to Articles](/how-to/).

## Platform

### BioStar X

* [Set Up Authentication](/platform/biostar_x/settings-device-details-auth)

  * [Facial Authentication Settings](/platform/biostar_x/settings-device-details-auth#faceDetectionSettings): Added BioEntry W3 to the devices that support the **Face Detect Setting** and **Operation Mode** options

  * [Multi Face Authentication](/platform/biostar_x/settings-device-details-auth#multiFaceAuth): Added guidance on the restriction on recording T&A events when this option is in use and on how to manage clock-in and clock-out times

  * [Set Authentication Methods](/platform/biostar_x/settings-device-details-auth#howToAuth): Updated guidance on how the device behaves when you change the **Auth Failure Lockout** settings while the device is locked

### BioStar Air

* [BioStar Air Release Notes](/platform/biostar_air/release-notes/bsair-release-notes#2140): Added release notes for version 2.14.0

#### New Documents

* [Integrate with OpenEye VMS](/platform/biostar_air/openeye-vms-integration): Added guidance on playing recorded video of access events in OpenEye and opening a gate using license plate recognition (LPR)

* Intrusion Zones

  * [Manage Intrusion Zones](/platform/biostar_air/manage-intrusion-zone): Added guidance on setting up intrusion zones that work with an alarm panel and specifying the permissions and methods for arming and disarming

  * [Wire the Alarm Panel to CS-20](/platform/biostar_air/wiring-alarm-panel-to-cs20): Added guidance on choosing a control mode that matches the alarm panel and wiring the panel to CoreStation 20

  * [Arm and Disarm Using a Device](/platform/biostar_air/arm-disarm-alarm-with-reader): Added guidance on arming and disarming with a device and an RFID card

* [Manage API Credentials](/platform/biostar_air/site-api-credentials): Added guidance on issuing API keys for integration with external systems and setting the permission scope, validity period, and IP allowlist

* [Add Secondary Devices to an Intelligent Device](/platform/biostar_air/add-secondary-device-to-reader): Added guidance on the supported combinations of primary and secondary devices and how to configure the RS-485 connection

* [Keypad PIN Authentication Doesn't Work](/platform/biostar_air/troubleshooting-keypad-pin-authentication): Added guidance on setting up PIN-only access without a card and what to check when PIN authentication fails

#### Document Updates

* [API Authentication](/platform/biostar_air/api-authentication#api-key-authentication): Added how to get an access token with an API key and how to switch from administrator account authentication

* [Using the User Management API](/platform/biostar_air/api-user-management#sample-application): Changed the Python sample code to use API key authentication

* [Supported Devices](/platform/biostar_air/access-control-hardware-compatibility): Added the XPass 2 (MAPB), X-Station 2 (APB), and CoreStation 20 (CS-20P) models and alarm panels

* [Device and Panel Configuration Options](/platform/biostar_air/device-info-settings): Added and updated guidance on RS-485, wireless LAN, and QR/barcode settings

* [Manage Registered Edge Devices](/platform/biostar_air/managing-registered-devices#device-connection-status): Updated the device connection status icons and descriptions

* [Settings for Additional Features](/platform/biostar_air/site-additional-settings): Added the option to select a video service and guidance on the new location of the QR code reader settings

* [Set Up Alerts and Reports](/platform/biostar_air/settings-alert-report#eventLog): Added guidance on real-time alerts for intrusion zone events

### CLUe

* [Add Device](/platform/clue/add-device): Added how to use **Device Self-Registration**, which lets installers register devices to a Place directly onsite

* [Register Device](/platform/clue/branch-device-registration): Moved the instructions for Branch Admins to register devices in the CLUe portal and assign them to Places into a separate document

## Devices

### Device Updates

* Added guidance on checking the wall mount bracket version before installing the tilting bracket to the installation guides for the following devices

  * [BioEntry W3](/device/bioentry_w3/installation)

  * [BioStation 3](/device/biostation_3/installation)

* [ViOnyx Web Server](/device/vionyx_webserver/)

  * [View Live](/device/vionyx_webserver/live-basic): Corrected the zoom level information

  * [Upload Audio Clips](/device/vionyx_webserver/upload-audio-clips): Corrected the supported audio sample rates

### Release Notes

* [BioEntry W3](/device/bioentry_w3/release-notes/106): Added release notes for version 1.0.6

* [BioStation 3](/device/biostation_3/release-notes/160): Added release notes for version 1.6.0

## How-to Articles

### BioStar 2 Technical Resources

We've newly published [BioStar 2 Technical Resources](/how-to/bs2_technical_resources/). You can find the documents you need to install, set up, and operate BioStar 2, organized by topic.

* [Feature Guides](/how-to/bs2_technical_resources/feature_guides/): Covers the basic concepts of BioStar 2, system configuration, and integration development using the API

* [Technical Guides](/how-to/bs2_technical_resources/technical_guides/): Covers the concept of the failover system, device installation, and how to enroll a Visual Face

* [White Paper](/how-to/bs2_technical_resources/white_paper/): Introduces mobile cards, FaceStation 2, the time and attendance system, and the BioStar 2 API

* [Application Note](/how-to/bs2_technical_resources/application_note/): Covers how to set up elevators and DM-20 wiring examples

* [Security Information](/how-to/bs2_technical_resources/security/): Covers how to protect communications between the BioStar 2 server and the web

### Common Technical Resources

We've newly published [Common Technical Resources](/how-to/common_technical_resources/). You can find information that applies across Suprema products.

* [Guideline for Face Authentication](/how-to/common_technical_resources/face-auth-guide)

* [How to Clean and Disinfect Suprema Products](/how-to/common_technical_resources/product-cleaning-disinfection)

* [RS-485 Wiring Guide](/how-to/common_technical_resources/rs485-wiring-guide)

* [Proper Use of Relays](/how-to/common_technical_resources/relay-usage-guide)

## Integrations

### New Integrations

We've newly published documentation on **Suprema Device Hub (C•CURE Connector)**, which connects Suprema devices directly to **C•CURE 9000** without BioStar.

* [Suprema Device Hub (C•CURE Connector)](/integration/ccure/device_hub/)

  * [Admin Guide](/integration/ccure/device_hub/admin_guide/introduction): Covers how to manage devices, users, credentials, and licenses with the Device Hub Desktop Client

  * [Installation Guide](/integration/ccure/device_hub/connector/ig-introduction): Covers how to install and configure C•CURE Connector for Device Hub

  * [User Manual](/integration/ccure/device_hub/connector/ug-overview): Covers how to manage devices and enroll credentials in C•CURE 9000

## Developer

[ViOnyx AI Camera API Update](/developer/vionyx)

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
