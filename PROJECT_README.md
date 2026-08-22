# Sultan — portfolio (со шпионским слоем)

Это твой старый проект (portfolio-gyjn), в него добавлены:
- приватная аналитика посетителей (Supabase),
- добровольный Telegram Login,
- `/admin` дашборд,
- "книжки" в Contact — карточки соцсетей стоят вразнобой, слегка под углом.

`.env` уже заполнен твоими ключами Supabase. Бот `sultan_login_bot` тоже уже
вписан — осталось только доделать шаги с секретом токена и Edge Function
(см. ниже), если ещё не закончил.

## Запуск

```bash
npm install
npm run dev
```

## Деплой

Так же, как раньше: GitHub → Vercel → New Project → добавь в Environment
Variables `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`,
`VITE_TELEGRAM_BOT_USERNAME` (те же значения, что в `.env`) → Deploy.

## Что добавилось и куда

```
src/
  admin/              — /admin: логин, дашборд, таймлайн посетителя
  lib/                — supabase client, session id, analytics
  hooks/useScrollDepthTracking.js
  components/common/SectionTracker.jsx   — логирует section_view,
                                            использует тот же IntersectionObserver,
                                            что и подсветка активного пункта навбара
  components/Contact/TelegramLoginButton.jsx
supabase/
  migrations/0001_init.sql   — схема + RLS (та же, что и раньше)
  functions/telegram-auth/   — Edge Function, проверка Telegram Login
```

Трекаются: page_view, section_view (top/about/skills/projects/experience/contact),
scroll_25/50/75/100, клики по Telegram/GitHub/Instagram/телефону в Contact,
клики по live-demo/GitHub в карточках проектов, длительность сессии.

## Если Telegram Login ещё не подключен до конца

1. В BotFather `/setdomain` на реальный домен сайта.
2. `npx supabase login` → `npx supabase link --project-ref ufkhfotewlrlfrvoboht`
3. `npx supabase secrets set TELEGRAM_BOT_TOKEN=токен-от-botfather`
4. `npx supabase functions deploy telegram-auth`

## Если ты ещё не в admins

Supabase → Authentication → Users → Add user (email+пароль) → скопируй UID →
SQL Editor:
```sql
insert into public.admins (user_id) values ('твой-uid');
```
