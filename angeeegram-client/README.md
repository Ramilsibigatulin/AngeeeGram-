AngeeeGram — мини-соцсеть
Лёгкий pet-project «мини-соцсеть» для портфолио: лента постов, профиль, поиск, авторизация (JWT).
Фронт на Vite + React + TypeScript + Tailwind v4, бэк на Express + MongoDB + JWT.

✨ Возможности
Лента, карточки постов (лайк, картинка)

Профиль пользователя, фильтрация постов по автору

Поиск пользователей (по имени/нику)

Регистрация/логин (JWT Bearer)

Клиентский стор: Zustand для auth и локальных постов

Готов к подключению реального API (React Query)

🧱 Технический стек
Frontend: React 18, Vite, TypeScript, Tailwind v4 (@import "tailwindcss" + @theme), TanStack Router, Zustand, React Hook Form, Zod, class-variance-authority
Backend: Node.js, Express, Mongoose (MongoDB), Zod, bcrypt/bcryptjs, jsonwebtoken, Helmet, CORS, Multer
Инфра: ts-node-dev, dotenv

🗂️ Структура
bash
Копировать
Редактировать
.
├─ angeeegram-client/ # фронт
│ ├─ src/
│ │ ├─ pages/ # страницы (Feed, Profile, Post, Search, auth/\*)
│ │ ├─ widgets/ # виджеты (Navbar, PostCard, Avatar)
│ │ ├─ ui/ # UI-примитивы (Button, Input, Textarea, Card)
│ │ ├─ store/ # zustand-сторы (auth, posts)
│ │ ├─ types/ # типы (post.ts)
│ │ ├─ lib/api.ts # axios-инстанс
│ │ ├─ router.tsx # tanstack router
│ │ ├─ main.tsx, index.css
│ │ └─ ...
│ └─ ...
└─ server/ # бэк
└─ src/
├─ app.ts, server.ts
├─ config/env.ts
├─ middlewares/auth.ts
└─ modules/
├─ auth/ (auth.routes.ts, auth.controller.ts)
├─ users/ (user.model.ts)
└─ posts/ (post.model.ts, post.routes.ts, post.controller.ts)
🚀 Быстрый старт (Dev) 0) Требования
Node.js 18+

MongoDB 7+ (локально или Docker)

1. Клонирование
   bash
   Копировать
   Редактировать
   git clone <repo-url> AngeeeGram
   cd AngeeeGram
2. Frontend
   bash
   Копировать
   Редактировать
   cd angeeegram-client
   npm i
   npm run dev

# откроется http://localhost:5173

Tailwind v4 — в src/index.css должно быть:

css
Копировать
Редактировать
@import "tailwindcss";

@theme {
--color-accent: #7C5CFF;
--color-ink: #0B0B0F;
--color-card: #111116;
--color-soft: #1A1B22;
}
PostCSS конфиг для v4:

js
Копировать
Редактировать
// postcss.config.js
export default { plugins: { "@tailwindcss/postcss": {} } }; 3) Backend
bash
Копировать
Редактировать
cd ../server
npm i

# если на Windows "bcrypt" капризничает:

# npm remove bcrypt && npm i bcryptjs && npm i -D @types/bcryptjs

npm run dev

# API: http://localhost:4000, health: /api/health

Создайте .env в server/:

ini
Копировать
Редактировать
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/angeeegram
JWT_SECRET=super_secret_key
CLIENT_URL=http://localhost:5173
Mongo в Docker (если локально нет):

bash
Копировать
Редактировать
docker run -d --name mongo -p 27017:27017 mongo:7
🔌 Связка фронта и бэка
Axios инстанс
angeeegram-client/src/lib/api.ts

ts
Копировать
Редактировать
import axios from "axios";
export const api = axios.create({ baseURL: "http://localhost:4000/api" });
api.interceptors.request.use((c) => {
const t = localStorage.getItem("ag_token");
if (t) c.headers.Authorization = `Bearer ${t}`;
return c;
});
Авторизация на фронте
POST /api/auth/register и POST /api/auth/login возвращают { token, user }

Сохраняем токен: useAuthStore.getState().loginLocal(user, token)

Пример в src/pages/auth/Login.tsx и Register.tsx

📡 Мини-документация API
Auth
POST /api/auth/register — { username, email, password, name }

POST /api/auth/login — { email, password }

GET /api/auth/me — заголовок Authorization: Bearer <token>

Posts
GET /api/posts — список постов (последние)

POST /api/posts — создать пост (защищён) { text, imageUrl? }

POST /api/posts/:id/like — лайк поста (защищён)

🧭 Навигация (TanStack Router)
Типобезопасные ссылки с параметрами:

tsx
Копировать
Редактировать

<Link to="/u/$username" params={{ username: "angeee" }} />
<Link to="/post/$postId"  params={{ postId: "p1" }} />
🧠 Zustand (стор)
src/store/auth.ts — user, loginLocal, logout (сохраняет токен в localStorage)

src/store/posts.ts — локальная «база»: posts, addPost, likePost

В реальном режиме — легко заменить на React Query поверх API

🏗️ Скрипт создания серверной структуры (PowerShell)
Запустить из корня репо:

powershell
Копировать
Редактировать
$dirs = @(
  "server\src","server\src\config","server\src\middlewares",
  "server\src\modules\auth","server\src\modules\users","server\src\modules\posts"
)
$dirs | % { New-Item -ItemType Directory -Path $_ -Force | Out-Null }
$files = @(
"server\src\server.ts","server\src\app.ts","server\src\config\env.ts",
"server\src\middlewares\auth.ts",
"server\src\modules\auth\auth.routes.ts","server\src\modules\auth\auth.controller.ts",
"server\src\modules\users\user.model.ts",
"server\src\modules\posts\post.model.ts","server\src\modules\posts\post.routes.ts","server\src\modules\posts\post.controller.ts"
)
$files | % { New-Item -ItemType File -Path $\_ -Force | Out-Null }
🧪 Полезные команды
client

bash
Копировать
Редактировать
npm run dev # dev сервер
npm run build # сборка
npm run preview # предпросмотр сборки
server

bash
Копировать
Редактировать
npm run dev # dev сервер (ts-node-dev)
🩹 Траблшутинг
Tailwind v4 и PostCSS:
Ошибка «use tailwindcss directly as a PostCSS plugin» → установите @tailwindcss/postcss и в postcss.config.js:

js
Копировать
Редактировать
export default { plugins: { "@tailwindcss/postcss": {} } };
В index.css используйте только @import "tailwindcss"; и @theme.

Unknown at rule @tailwind/@theme:
Это подсветка VS Code. Поставьте Tailwind CSS IntelliSense или добавьте:

json
Копировать
Редактировать
"css.lint.unknownAtRules": "ignore",
"files.associations": { "\*.css": "tailwindcss" }
Maximum update depth exceeded:
Не вызывайте setState/store.set во время рендера; используйте стабильные селекторы zustand (useStore(s => s.posts)) и useMemo для производных данных. Мы уже пофиксили на странице профиля.

TanStack Router параметры:
Не пишите шаблонные строки в to. Используйте:

tsx
Копировать
Редактировать

<Link to="/u/$username" params={{ username: "..." }} />
bcrypt типы/сборка на Windows:
Поставьте @types/bcrypt или переключитесь на bcryptjs:

bash
Копировать
Редактировать
npm remove bcrypt && npm i bcryptjs && npm i -D @types/bcryptjs
🗺️ Дорожная карта
Подключить ленту к API (React Query)

Публикация/лайки через API (optimistic update)

Комментарии

Загрузка изображений (Multer → Cloudinary)

Подписки/ленту подписок

Тёмная/светлая тема, скелетоны, бесконечная лента

Деплой (Render/Vercel + Mongo Atlas)

📜 Лицензия
MIT — делайте форки, улучшайте, присылайте PR.

🙌 Автор
AngeeeGram — учебный проект для портфолио фронтенд-разработчика. Если у вас есть идеи/вопросы — создавайте issue!
