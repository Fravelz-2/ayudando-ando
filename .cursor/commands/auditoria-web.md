# Auditoría web — SEO, accesibilidad, UX/UI y seguridad (`/auditoria-web`)

## Cuándo ejecutar

- El usuario invoca **`/auditoria-web`** o pide auditoría en **SEO**, **accesibilidad (a11y)**, **UX/UI** o **seguridad**.
- Complementa **`/problems-search`**; profundiza en calidad percibida por usuarios, buscadores y superficie de ataque.
- **No** implica corregir nada salvo petición explícita posterior.

## Alcance del proyecto

Repo **`ayudando-ando`**. App Next.js 16 en `src/app/`:

| Ruta             | Propósito                                               |
| ---------------- | ------------------------------------------------------- |
| `/`              | Landing — CTA donar / transparencia                     |
| `/donar`         | Nequi, PayPal, Vaki, anti-fraude                        |
| `/transparencia` | Resumen, tabla de movimientos, compromiso de devolución |
| `/admin/login`   | Login Firebase (email/contraseña)                       |
| `/admin`         | Panel — editar donaciones y transparencia               |

Stack: **Firebase Auth** (admin), **Firestore** (`site/publicConfig`), **Vercel Analytics**, tema claro/oscuro.

## Objetivo

Informe **accionable** en cuatro ejes, prioridad P0→P3:

1. **SEO** — metadata, indexación, enlaces.
2. **Accesibilidad** — teclado, foco, contraste, semántica.
3. **UI/UX** — flujos donación/transparencia, móvil, copy en español.
4. **Seguridad** — headers, API admin, Firebase, secretos, reglas Firestore.

## Comprobaciones automáticas

- `pnpm run lint`
- `pnpm run typecheck`
- `pnpm run test`
- `pnpm run build`
- Opcional: `pnpm run react:doctor`, `pnpm run lighthouse:local`

## 1. SEO

- `src/app/layout.tsx` — `metadata`, `metadataBase`, OG, Twitter, favicon.
- `src/lib/site.ts` — `getSiteUrl()`, `NEXT_PUBLIC_SITE_URL`.
- Títulos por ruta: `/donar`, `/transparencia`.
- Una `<h1>` por página; jerarquía de headings.
- Enlaces internos header/footer; CTAs con destino real.
- Valorar `robots.ts` / `sitemap.ts` si faltan (P2–P3).

## 2. Accesibilidad

- `SkipLink`, `#main-content`, `scroll-padding-top`.
- `focusRing` / `focusLink` en header, footer, CTAs, formularios admin.
- `ThemeToggle` — `aria-label`, foco visible.
- Logo + texto en header — enlace accesible.
- Contraste rojo `#ce1126` sobre blanco y blanco sobre fondo oscuro.
- Tablas de transparencia — `<th>` asociados, scroll horizontal en móvil.

## 3. UI/UX

- Landing: jerarquía, CTAs claros, franja roja de marca.
- `/donar`: datos Nequi legibles, link PayPal externo con icono.
- `/transparencia`: estados vacíos, fechas “Por definir”, tabla responsive.
- Admin: feedback al guardar, errores de validación, logout.
- Tema claro por defecto; switcher oscuro sin flash brusco.
- Móvil: header, nav, botones táctiles.

## 4. Seguridad

- `next.config.ts` — security headers (X-Frame-Options, HSTS prod, etc.).
- Secretos: `FIREBASE_PRIVATE_KEY`, `FIREBASE_ADMIN_UID` solo servidor.
- `PUT /api/admin/site-config` — exige sesión admin verificada.
- `POST /api/admin/session` — solo UID en `FIREBASE_ADMIN_UID`.
- `firestore.rules` — deny all client; mutaciones vía Admin SDK.
- Cookie admin: `httpOnly`, `secure` en prod, `sameSite: lax`.
- Validación Zod en body de site-config.
- Enlaces externos: `rel="noopener noreferrer"`.

## Formato del informe

```markdown
## Resumen ejecutivo

- Hallazgos por eje: SEO (n), A11y (n), UX (n), Seguridad (n).
- P0: … | P1: … | P2: … | P3: …

## SEO

### P0 / P1

…

## Accesibilidad

…

## UI/UX

…

## Seguridad

…

## Comprobaciones ejecutadas

…
```

- Informe en **español**; máximo ~20–30 ítems con impacto real.
- No aplicar fixes masivos sin petición.
