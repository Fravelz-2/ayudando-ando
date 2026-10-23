# Instrucción: actualizar configuración del sitio (Firestore + fallback)

## Cuándo usar

Cuando el usuario **edita donaciones, fechas de transparencia o movimientos** y quiere mantener coherencia entre Firestore, `.env` y la UI pública.

## Qué debe adjuntar el usuario

1. El comando **`/update-site-config`** (o este archivo) **o** indicación explícita.
2. El archivo o flujo tocado: panel `/admin`, `src/lib/site-config/`, `src/data/transparency-entries.json`, `.env.example`, páginas `/donar` o `/transparencia`.

## Qué debe hacer el asistente

1. **Leer** `src/lib/site-config/types.ts` — esquema Zod de `SiteConfig`, `TransparencyEntry`.
2. **Documento Firestore**: `site/publicConfig` (`SITE_CONFIG_DOC_PATH` en `src/lib/firebase/constants.ts`).
3. **Lectura pública**: `getSiteConfig()` en `get-site-config.ts` — Firestore primero, fallback a `defaults.ts` (env + JSON).
4. **Escritura admin**: solo vía `PUT /api/admin/site-config` con sesión Firebase verificada (`FIREBASE_ADMIN_UID`).
5. **Movimientos de transparencia**: campos `date`, `type`, `amount`, `platform`, `note`, `category` (opcional en salidas).
6. **Categorías de salida**: `ayuda-calle`, `personal`, `produccion`, `ads`, `otro` — afectan totales en `calculate-summary.ts`.
7. **Donaciones**: `nequiNumber`, `nequiKey`, `nequiHolder`, `paypalUrl`, `vakiUrl`.
8. **Redes**: `instagramUrl`, `youtubeUrl`, `tiktokUrl`.
9. Tras guardar en API, `revalidatePath` en `/donar`, `/transparencia`, `/`.
10. **Fallback**: si Firebase no está configurado, actualizar `.env.example` y `src/data/transparency-entries.json` como referencia; documentar en README.
11. **Corregir ortografía en español** en notas y copy visible si detecta errores.

## Archivos relacionados

| Archivo                                     | Rol                              |
| ------------------------------------------- | -------------------------------- |
| `src/lib/site-config/types.ts`              | Esquema y tipos                  |
| `src/lib/site-config/defaults.ts`           | Fallback desde env + JSON        |
| `src/lib/site-config/repository.ts`         | Lectura/escritura Firestore      |
| `src/lib/site-config/get-site-config.ts`    | Getter unificado                 |
| `src/lib/transparency/calculate-summary.ts` | Totales y porcentajes            |
| `src/features/admin/AdminDashboard.tsx`     | UI de edición                    |
| `src/app/api/admin/site-config/route.ts`    | API PUT/GET                      |
| `src/data/transparency-entries.json`        | Fallback de movimientos          |
| `.env.example`                              | Variables de donación y Firebase |

## Resultado esperado

Config **tipada, validada con Zod y coherente** entre admin, API, Firestore y páginas públicas. Sin montos negativos ni fechas inválidas en producción.

## Commits sugeridos

Ver `.cursor/commands/auto-commit.md`:

```text
feat(site-config): sync transparency entries after admin save

fix(donate): read PayPal URL from Firestore config
```
