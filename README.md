# marlbara.dev

**Русский** · [English](README.en.md)

<img src="marlbara.png" width="96" height="96" alt="Иконка marlbara.dev" />

marlbara.dev — настольное приложение для настройки игровой активности в Discord. Можно выбрать игру для статуса, указать текст и настроить длительность сессии.

## Скачать для Windows

**[marlbara.dev 1.3.6 для Windows x64](https://github.com/cdhunner/marlbara.dev/releases/download/v1.3.6/marlbara_1.3.6_x64_portable.exe)** · [Все релизы](https://github.com/cdhunner/marlbara.dev/releases)

Запустите настольный Discord, затем откройте `marlbara_1.3.6_x64_portable.exe`. Установка не нужна.

## Как пользоваться

- **Фейковый статус.** Выберите игру, при желании добавьте свой текст и нажмите **«Показать статус»**.
- **Фарм часов.** Выберите одну или несколько игр. При выборе нескольких игр приложение переключает их по очереди.
- **Дашборд.** Запускайте игры группами и следите за прогрессом сессии и журналом событий.
- **База игр и настройки.** Просматривайте каталог и управляйте историей запусков.

Чтобы друзья видели игровую активность, включите **«Поделиться моей активностью»** в настройках Discord. Начисление времени и значков зависит от Discord. Доступность игр зависит от платформы.

## Связь и поддержка

Discord — `@marlbaragold`. Ник и адрес для поддержки можно скопировать в разделе **«Связь и поддержка»** внутри приложения.

## Сборка из исходников

Понадобятся Node.js, Rust и [зависимости Tauri для вашей платформы](https://v2.tauri.app/start/prerequisites/).

```bash
git clone https://github.com/cdhunner/marlbara.dev.git
cd marlbara.dev
npm ci
npm run tauri dev
```

Сборка портативного `.exe` на Windows:

```bash
npm run tauri build -- --no-bundle
```

Готовый файл находится в `src-tauri/target/release/marlbara.exe`.

## Лицензия

[MIT](LICENSE)
