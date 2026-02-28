# MakeMeet Gateway

API-слой между Rails (MakeMeet) и внешними сервисами.

## Что делает
- Принимает запрос от Telegram-бота
- Проверяет ADMIN_TOKEN
- Запрашивает данные у Rails (/api/admin/overview)
- Возвращает JSON

## Запуск

```bash
cd makemeet-gateway
npm install
npm run dev
