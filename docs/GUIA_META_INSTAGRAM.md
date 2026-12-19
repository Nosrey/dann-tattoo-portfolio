# Guía Paso a Paso: Conectar Instagram (`@dannhourglass`) Gratis con la API Oficial de Meta

Esta guía explica exactamente lo que necesitas configurar **una sola vez** para que el portafolio web lea las publicaciones de `@dannhourglass` gratis y se mantenga actualizado automáticamente cada 3 horas (con renovación automática del token cada 15 días).

---

## Paso 1 — Verificar la cuenta de Instagram de Daniela (2 minutos)

En la app de Instagram con la cuenta **`@dannhourglass`**:
1. Asegúrate de que la cuenta sea **Pública** (*Configuración y privacidad → Privacidad de la cuenta → desactivar Cuenta privada*).
2. Asegúrate de que sea **Cuenta Profesional** (*Modo Creador* o *Empresa*):
   - *Configuración y privacidad → Tipo de cuenta y herramientas → Cambiar a cuenta profesional* (Creador es ideal para tatuadores).
   - Con el modo **Instagram API con Instagram Login** (el que viene configurado por defecto en este proyecto), **no necesitas crear ni vincular una página de Facebook**.

---

## Paso 2 — Crear la app gratuita en Meta for Developers (5 minutos)

1. Entra a [developers.facebook.com](https://developers.facebook.com/) e inicia sesión (puede hacerlo Daniela o tú como desarrollador).
2. Haz clic en **Mis aplicaciones → Crear aplicación**.
3. En tipo / caso de uso, elige **Otros** → tipo **Negocios (Business)** (o selecciona directamente el producto **Instagram** si aparece en el asistente).
4. Ponle un nombre claro, por ejemplo: `Portafolio Daniela Diaz`.
5. Dentro del panel de la app, busca el producto **Instagram** y haz clic en **Configurar** (*API setup with Instagram login*).
6. En la sección **Generar tokens de acceso** (*Generate access tokens*):
   - Haz clic en **Agregar cuenta** (*Add account*) e inicia sesión con **`@dannhourglass`** (si la app está en modo Desarrollo, agrega primero `@dannhourglass` en *Roles de la app → Roles → Probadores de Instagram* y acepta la invitación en Instagram Web en *Configuración → Permisos del sitio web → Aplicaciones y sitios web → Invitaciones de prueba*).
   - Haz clic en **Generar token** (*Generate token*), acepta los permisos de lectura de perfil y medios, y **copia el token largo** que te entrega Meta (empieza típicamente con `IGAA...` o `IGQV...`).

> **Importante:** Nunca subas ese token a GitHub. Solo va en `.env.local` (en tu PC) y en las *Environment Variables* de Vercel.

---

## Paso 3 — Probar en tu computadora (local)

1. Crea un archivo `.env.local` en la raíz del proyecto copiando `.env.example`.
2. Configura estas 3 líneas:

```env
INSTAGRAM_PROVIDER=meta
INSTAGRAM_API_MODE=instagram_login
INSTAGRAM_ACCESS_TOKEN=PEGA_AQUI_EL_TOKEN_DE_META
CRON_SECRET=cualquier_clave_larga_y_secreta_123456
```

3. Reinicia `npm run dev` y abre:
   - `http://localhost:3000/api/instagram/status` → debe responder `"activeSource": "meta"` y `"postsCount"` > 0.
   - `http://localhost:3000` → la galería ya mostrará los tatuajes reales de `@dannhourglass`.

---

## Paso 4 — Mantener el token actualizado SOLO y GRATIS en producción (Vercel)

Los tokens de Meta duran **60 días**. Este proyecto ya incluye:
- **Revalidación automática del feed cada 3 horas** (actualiza fotos nuevas y renueva las URLs de imágenes de Meta antes de que expiren).
- **Cron gratuito configurado en `vercel.json`** que llama a `/api/cron/refresh-instagram-token` los días **1 y 15 de cada mes** para extender el token otros 60 días de forma indefinida.

Para que ese token renovado se guarde de forma persistente en Vercel (que no tiene disco permanente), elige **una** de estas dos opciones gratuitas:

### Opción A (Recomendada, 2 minutos, 100% gratis): Upstash Redis
1. En tu proyecto de Vercel ve a **Storage → Marketplace → Upstash Redis** (plan gratuito).
2. Vincula la base al proyecto: Vercel agrega automáticamente `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`.
3. ¡Listo! El sitio guardará ahí tanto el token renovado cada 15 días como una copia de respaldo del feed por si Meta alguna vez se cae.

### Opción B (Alternativa 100% gratis sin base externa): Vercel API Token
1. Crea un token en `vercel.com/account/tokens` y agrégalo como `VERCEL_API_TOKEN` junto con `VERCEL_PROJECT_ID` en las variables de entorno de tu proyecto.
2. Cada 15 días el Cron actualizará automáticamente la variable `INSTAGRAM_ACCESS_TOKEN` en Vercel.

---

## Bonus: Actualizar la galería al instante

Normalmente una foto nueva en Instagram aparecerá en la web en máximo **3 horas** (gratis y sin tocar nada). Si alguna vez Daniela sube una pieza y quiere verla **en el mismo minuto**, solo hay que abrir esta URL (puedes guardarla como favorito privado):

```text
https://TU-DOMINIO.com/api/instagram/revalidate?secret=TU_CRON_SECRET
```
