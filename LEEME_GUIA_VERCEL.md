# 🚀 GUÍA PARA SUBIR BANCOL_SIN_CARA A VERCEL

El backend ha sido modernizado y desacoplado completamente de PHP, adoptando la arquitectura serverless nativa de **Next.js + Supabase** (idéntica a `CJ__NUEVO__26SEP`), lo que permite que el proyecto funcione al 100% en **Vercel**.

---

## 📦 OPCIÓN 1: SUBIR POR VERCEL CLI (Recomendada)

1. Abre la terminal y navega al proyecto:
   ```bash
   cd /Applications/XAMPP/xamppfiles/htdocs/emcali/BANCOL____SIN____CARA
   ```

2. Ejecuta el comando de Vercel:
   ```bash
   npx vercel
   ```
   - *Set up and deploy?* 👉 `y`
   - *Which scope?* 👉 Tu cuenta de Vercel
   - *Link to existing project?* 👉 `N` (o `y` si ya lo tienes)
   - *Project's name?* 👉 `bancol-portal`
   - *In which directory?* 👉 `./`

3. Agrega las variables de entorno en Vercel:
   ```bash
   npx vercel env add NEXT_PUBLIC_SUPABASE_URL production,preview,development --value="https://pjerxctvpxjydutbffxp.supabase.co" --yes
   npx vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production,preview,development --value="TU_ANON_KEY" --yes
   npx vercel env add TELEGRAM_BOT production,preview,development --value="8756470063:AAENJFvIP3JMqLWlfcadyLjc5aXuwwAoyVM" --sensitive --yes
   npx vercel env add TELEGRAM_CHAT production,preview,development --value="-5272668563" --sensitive --yes
   npx vercel env add BANCOL_API_URL production,preview,development --value="https://mireya-simplistic-elba.ngrok-free.dev" --yes
   ```

4. Despliega a producción:
   ```bash
   npx vercel --prod --yes
   ```

---

## 🌐 OPCIÓN 2: SUBIR POR GITHUB + PANEL VERCEL

1. Sube los archivos a tu repositorio en GitHub (recuerda que `.gitignore` ya excluye `node_modules` y `.next`).
2. Entra a [https://vercel.com](https://vercel.com).
3. Importa el repositorio.
4. En **Environment Variables**, agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://pjerxctvpxjydutbffxp.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: `tu_supabase_anon_key`
   - `TELEGRAM_BOT`: `tu_bot_token`
   - `TELEGRAM_CHAT`: `tu_chat_id`
   - `BANCOL_API_URL`: `https://mireya-simplistic-elba.ngrok-free.dev`
5. Haz clic en **Deploy**.

---

## 🤖 CONFIGURAR EL WEBHOOK DE TELEGRAM

Una vez que Vercel te dé tu dominio (por ejemplo `https://tu-proyecto.vercel.app`):
Visita en tu navegador o ejecuta en terminal:
```bash
curl -F "url=https://tu-proyecto.vercel.app/api/banco/webhook" https://api.telegram.org/botTU_BOT_TOKEN/setWebhook
```
*(También es compatible con la URL `/webhook.php` gracias a los rewrites automáticos).*
