# Auditoría global de problemas (`/problems-search`)

## Cuándo ejecutar

- El usuario invoca **`/problems-search`** o pide una **búsqueda / auditoría global** de problemas que puedan afectar la web.
- No implica corregir nada salvo que el usuario lo pida después; el objetivo primero es **inventariar y priorizar**.

## Objetivo

Recorrer el proyecto de forma **sistemática**, desde lo **más global y crítico** hasta lo **más local y menor impacto**,
y entregar un informe ordenado por **prioridad** (P0→P3).

Considerar el **impacto en producción** (usuarios, SEO, seguridad, build/CI, rendimiento, accesibilidad) y la
**probabilidad** de que el problema ocurra en la web desplegada.

## Qué debe hacer el asistente

1. **Comprobaciones automáticas** (sin saltar hooks ni alterar git config):
   - `pnpm run lint`
   - `pnpm run typecheck`
   - `pnpm run test`
   - `pnpm run build` con `NEXT_PUBLIC_SITE_URL` del entorno o dominio de despliegue
   - Opcional: `pnpm run format:check`, `pnpm run react:doctor`, `pnpm run lighthouse:local`
2. **Revisar código y configuración** según las áreas del apartado «Factores y prioridades».
3. **No inventar problemas**: cada hallazgo debe citar archivo/ruta o salida de comando.
4. **Respetar** `.cursor/rules/component-scope.mdc` y `.cursor/rules/information.mdc`.
5. **No commitear ni pushear** salvo petición explícita.

## Factores y prioridades

| Nivel  | Etiqueta | Criterio orientativo                                                           |
| ------ | -------- | ------------------------------------------------------------------------------ |
| **P0** | Crítico  | Build/CI roto, secretos expuestos, admin sin auth, API de site-config abierta. |
| **P1** | Alto     | SEO roto, a11y que bloquea navegación, datos de donación incorrectos en prod.  |
| **P2** | Medio    | Lint/types, deuda estructural, metadata incompleta, headers de seguridad.      |
| **P3** | Bajo     | Estilo, docs, nitpicks sin impacto inmediato.                                  |

### 1. Global e infraestructura (P0–P1)

- Build y CI: `package.json`, `pnpm-workspace.yaml`, lockfile.
- Variables: `NEXT_PUBLIC_*`, Firebase Admin, `FIREBASE_ADMIN_UID`.
- `next.config.ts`, `firebase.json`, `firestore.rules`.
- Secretos en git o en cliente.

### 2. Rutas y App Router (P0–P1)

- Rutas: `/`, `/donar`, `/transparencia`, `/admin`, `/admin/login`.
- API: `/api/admin/session`, `/api/admin/site-config` — auth en mutaciones.
- Imports rotos, páginas que no leen Firestore/fallback correctamente.

### 3. Firebase y datos (P0–P1)

- `src/lib/site-config/` — lectura/escritura, fallback a `.env` + JSON.
- `src/lib/firebase/server-auth.ts` — solo `FIREBASE_ADMIN_UID` autorizado.
- Firestore rules: todo denegado al cliente; Admin SDK en servidor.
- Panel admin: sesión httpOnly, logout, validación Zod al guardar.

### 4. SEO y metadata (P1)

- `src/app/layout.tsx` — metadata, Open Graph, favicon (`logo-ayudando-ando.png`).
- `getSiteUrl()` en `src/lib/site.ts`.
- Ausencia de `robots.ts` / `sitemap.ts` si aplica.

### 5. Accesibilidad (P1–P2)

- Skip link, focus visible (`focus-ring.ts`, `globals.css`).
- Teclado en header, theme toggle, CTAs de home y `/donar`.
- Contraste rojo/blanco en tema claro y oscuro.

### 6. UI, layout y arquitectura (P2)

- Component-scope: nada de admin en `components/` global sin necesidad.
- Tema claro/oscuro coherente en todas las páginas.

### 7. Calidad de código (P2–P3)

- ESLint, TypeScript, Vitest.
- `README.md` y `.env.example` alineados con el código.

## Formato del informe (obligatorio)

```markdown
## Resumen ejecutivo

- X críticos (P0), Y altos (P1), …
- Qué atacar primero.

## P0 — Crítico

- [ ] **Título** — archivo — impacto — fix sugerido

## P1 — Alto

…

## P2 — Medio

…

## P3 — Bajo

…

## Comprobaciones ejecutadas

- `pnpm run lint` — OK / fallos
- …

## Sin hallazgos relevantes

- (opcional)
```

- Máximo **~15–25 ítems** con impacto real.
- Informe en **español**; no aplicar fixes masivos sin petición.

## Complemento

Auditoría focalizada SEO/a11y/UX/seguridad: derivar a **`/auditoria-web`**.
