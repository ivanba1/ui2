# my-ui-kit

Персональный React UI-кит на обычном CSS с поддержкой тёмной темы.
## Компоненты

- `Button` — варианты primary/secondary/ghost/danger, размеры sm/md/lg, loading
- `Input` — label, helperText, error, размеры
- `Card` — контейнер с padding и hover
- `Badge` — neutral/primary/success/danger
- `ThemeToggle` — кнопка переключения темы
- `ThemeProvider` / `useTheme` — управление темой (light/dark/system)

## Тёмная тема

Тема управляется через `data-theme` на `<html>` и CSS-переменные.
Для предотвращения FOUC добавьте `<ThemeScript />` в `<head>`.