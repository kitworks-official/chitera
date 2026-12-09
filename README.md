<div align="center">
  <img src="icon.png" alt="Chitera Logo" width="120" height="120" />
  
  # Chitera

  **A cross-platform YouTube Music client with built-in DPI bypass.**

  ![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)
  ![Tauri 2](https://img.shields.io/badge/Tauri_2-24C8D8?style=for-the-badge&logo=tauri&logoColor=white)
  ![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Windows](https://img.shields.io/badge/Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white)
  ![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)
  ![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)

  > **Source code is not published.** This repository is strictly for distributing ready-to-use builds (Releases).
</div>

---

## 🇷🇺 Русский

### О проекте и мотивация
Chitera появился как ответ на конкретную проблему. На рынке существовали два типа клиентов: красивые (как Metrolist или ArchiveTune) с поддержкой офлайн-режима, но требующие включения отдельного VPN для работы; и клиенты без VPN (как Lane), но платные и без функции скачивания треков.

**Chitera создавалась с целью объединить лучшее из обоих миров:** предложить современный интерфейс, полноценный офлайн-режим и встроенный обход блокировок (DPI), избавляющий пользователя от необходимости использовать сторонние VPN-сервисы.

### ⚠️ Важное примечание по версиям
*   **Версии ниже 2.0 (v1.0 – v1.7)** — это нативные Android-приложения, написанные на **Kotlin + Jetpack Compose**. Они использовали оригинальный C-движок ByeDPI через JNI.
*   **Версии 2.0 и выше** — это полностью переписанное с нуля приложение с единой кодовой базой для Windows, Linux и Android.

### Техническая архитектура (Chitera 2.0)
Проект построен на базе современного стека и использует гибридную архитектуру:
*   **UI/UX:** React 19, TypeScript, Framer Motion, Solar Icons. Интерфейс спроектирован с учётом гайдлайнов Material 3 Expressive и адаптируется под мобильные и десктопные экраны.
*   **Ядро (Core):** Rust, Tauri 2.
*   **Обход блокировок:** Интеграция оригинального C-движка ByeDPI (через FFI). Приложение автоматически подбирает рабочую стратегию обхода под конкретного провайдера.
*   **Воспроизведение:** Rust Playback Core (Rodio/Symphonia) на ПК и ExoPlayer/Media3 на Android (с поддержкой уведомлений и фонового воспроизведения).
*   **Данные:** Локальная база данных SQLite для кэша, истории, плейлистов и офлайн-треков.

### Возможности
*   Поиск, воспроизведение и полноценная навигация по каталогу.
*   Скачивание треков для офлайн-прослушивания (параллельная загрузка).
*   Синхронизированные тексты песен (word-by-word).
*   Поддержка кастомных HTTP и SOCKS5 прокси.
*   Интеграция с системными медиа-плеерами (SMTC на Windows, MPRIS на Linux).
*   Локализация: Русский, Английский, Немецкий.

### Скачать
Последние версии APK и установщиков для ПК доступны в разделе **[Releases](../../releases)**.

*   **Сайт проекта:** https://chitera.neocities.org/
*   **Telegram:** https://t.me/official_xero

---

## 🇬🇧 English

### About & Motivation
Chitera was created to address a specific gap in the market. Existing clients generally fell into two categories: aesthetically pleasing options with offline support (like Metrolist or ArchiveTune) that required a separate VPN to function; and VPN-free alternatives (like Lane) that were paid and lacked offline downloading.

**Chitera aims to combine the best of both:** a modern interface, full offline capabilities, and a built-in DPI bypass mechanism, eliminating the need for third-party VPNs.

### ⚠️ Note on Versions
*   **Versions below 2.0 (v1.0 – v1.7)** — Native Android apps written in **Kotlin + Jetpack Compose**, utilizing the original C-engine ByeDPI via JNI.
*   **Version 2.0 and above** — A complete rewrite with a unified cross-platform codebase for Windows, Linux, and Android.

### Architecture Overview (Chitera 2.0)
*   **Frontend:** React 19, TypeScript, Framer Motion (Material 3 Expressive design).
*   **Backend:** Rust, Tauri 2.
*   **DPI Bypass:** Native C-engine (ByeDPI) integrated via FFI for automated strategy selection.
*   **Playback:** Rust Playback Core (Rodio/Symphonia) on Desktop and ExoPlayer/Media3 on Android.
*   **Storage:** SQLite for local library and offline caching.

### Features
*   Music search and playback.
*   Offline downloads (parallel chunked downloading).
*   Word-by-word synced lyrics.
*   Custom HTTP and SOCKS5 proxy support.
*   System media controls integration.
*   Localization: English, Russian, German.

### Download
The latest builds are available in the **[Releases](../../releases)** section.

---

## 🇩🇪 Deutsch

### Über das Projekt & Motivation
Chitera entstand als Antwort auf eine konkrete Marktlücke. Bestehende Clients fielen in der Regel in zwei Kategorien: optisch ansprechende Apps mit Offline-Unterstützung (wie Metrolist oder ArchiveTune), die jedoch ein separates VPN erforderten; und VPN-freie Alternativen (wie Lane), die kostenpflichtig waren und keine Offline-Downloads boten.

**Chitera vereint das Beste aus beiden Welten:** eine moderne Benutzeroberfläche, vollwertige Offline-Funktionen und einen integrierten DPI-Bypass, der die Notwendigkeit eines Drittanbieter-VPNs überflüssig macht.

### ⚠️ Hinweis zu den Versionen
*   **Versionen unter 2.0 (v1.0 – v1.7)** — Native Android-Apps, geschrieben in **Kotlin + Jetpack Compose** (mit ByeDPI C-Engine über JNI).
*   **Version 2.0 und höher** — Eine komplette Neuentwicklung mit einer einheitlichen Cross-Platform-Architektur für Windows, Linux und Android.

### Architektur (Chitera 2.0)
*   **Frontend:** React 19, TypeScript, Framer Motion.
*   **Backend:** Rust, Tauri 2.
*   **DPI-Bypass:** Native C-Engine (ByeDPI) über FFI integriert.
*   **Wiedergabe:** Rust Playback Core (Desktop) und ExoPlayer/Media3 (Android).
*   **Datenbank:** SQLite für lokale Mediathek und Offline-Cache.

### Funktionen
*   Musiksuche und -wiedergabe.
*   Offline-Downloads.
*   Synchronisierte Songtexte.
*   Unterstützung für HTTP- und SOCKS5-Proxys.
*   System-Mediensteuerung.
*   Sprachen: Deutsch, Englisch, Russisch.

### Download
Die neuesten Versionen findest du im Bereich **[Releases](../../releases)**.

---

<div align="center">
  <p><b>Disclaimer:</b> Chitera is an unofficial third-party client. It is not affiliated with, endorsed by, or connected to YouTube or Google. The developers are not responsible for how this software is used.</p>
</div>
