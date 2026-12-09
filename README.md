# Chitera

Chitera — это кроссплатформенный клиент YouTube Music с открытым интерфейсом, локальной библиотекой и встроенными механизмами обхода сетевых ограничений.

> **Исходный код не публикуется.** Данный репозиторий предназначен исключительно для распространения готовых сборок (Releases).

---

## 🇷🇺 Русский

### О проекте
Chitera — это неофициальный клиент YouTube Music. Изначально проект создавался как альтернатива стандартному веб-интерфейсу с поддержкой локального офлайн-режима и встроенным обходом блокировок (DPI) для пользователей из РФ.

Текущая версия (Chitera 2.0) представляет собой полностью переписанное с нуля приложение с единой кодовой базой для Windows, Linux и Android.

### Техническая архитектура (Chitera 2.0)
Проект построен на базе современного стека и использует гибридную архитектуру:
*   **UI/UX:** React 19, TypeScript, Framer Motion, Solar Icons. Интерфейс спроектирован с учётом гайдлайнов Material 3 Expressive и адаптируется под мобильные и десктопные экраны.
*   **Ядро (Core):** Rust, Tauri 2.
*   **Взаимодействие с API:** Встроенный клиент InnerTube для работы с каталогом YouTube Music.
*   **Обход блокировок (DPI Bypass):** Интеграция оригинального C-движка ByeDPI (через FFI). Приложение автоматически подбирает рабочую стратегию обхода под конкретного провайдера.
*   **Воспроизведение:** 
    *   *Десктоп:* Rust Playback Core (Rodio/Symphonia).
    *   *Android:* ExoPlayer/Media3 с поддержкой уведомлений и фонового воспроизведения.
*   **Данные:** Локальная база данных SQLite для кэша, истории, плейлистов и офлайн-треков.

### Возможности
*   Поиск, воспроизведение и полноценная навигация по каталогу.
*   Скачивание треков для офлайн-прослушивания (с поддержкой параллельной загрузки).
*   Синхронизированные тексты песен (word-by-word).
*   Поддержка кастомных HTTP и SOCKS5 прокси.
*   Интеграция с системными медиа-плеерами (SMTC на Windows, MPRIS на Linux).
*   Локализация: Русский, Английский, Немецкий.

### Скачать
Последние версии APK и установщиков для ПК доступны в разделе **[Releases](../../releases)**.

*   **Сайт проекта:** https://chitera.neocities.org/
*   **Telegram (Новости и поддержка):** https://t.me/official_xero

---

## 🇬🇧 English

### About
Chitera is an unofficial YouTube Music client for Windows, Linux, and Android. It focuses on providing a native-feeling UI, offline playback, and built-in DPI bypass capabilities to ensure unrestricted access to music.

Chitera 2.0 is a complete rewrite utilizing a modern cross-platform architecture.

### Architecture Overview (Chitera 2.0)
*   **Frontend:** React 19, TypeScript, Framer Motion (Material 3 Expressive design).
*   **Backend:** Rust, Tauri 2.
*   **Networking:** InnerTube API integration.
*   **DPI Bypass:** Native C-engine (ByeDPI) integrated via FFI for automated strategy selection.
*   **Playback:** Rust Playback Core on Desktop (Rodio/Symphonia) and ExoPlayer/Media3 on Android.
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

### Über das Projekt
Chitera ist ein Inoffizieller YouTube Music Client für Windows, Linux und Android. Der Fokus liegt auf einer nativen Benutzeroberfläche, Offline-Wiedergabe und integrierten Mechanismen zur Umgehung von Netzwerksperren (DPI).

Chitera 2.0 ist eine komplette Neuentwicklung mit einer modernen Cross-Platform-Architektur.

### Architektur (Chitera 2.0)
*   **Frontend:** React 19, TypeScript, Framer Motion (Material 3 Expressive).
*   **Backend:** Rust, Tauri 2.
*   **Netzwerk:** InnerTube-API-Integration.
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

### ⚠️ Disclaimer / Отказ от ответственности
Chitera is a third-party client. It is not affiliated with, endorsed by, or connected to YouTube or Google. The developers are not responsible for how this software is used. Availability of features depends on network conditions and third-party service changes.
