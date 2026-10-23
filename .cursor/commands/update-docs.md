# Actualizar documentación (README y Markdown del repo)

Usar cuando el usuario invoque **`/update-docs`**, adjunte este archivo o mencione actualizar docs, con uno o más Markdown (`@`).

## Modos

- **Por defecto / `@` archivos:** ortografía + sync del par bilingüe (según idioma fuente).
- **`sync-en` / "sincronizar a inglés":** tomar `README.md` (y docs ES si aplica) como
  **fuente** y **actualizar o crear** el espejo EN (`README.EN.md` / `README.en.md`). No
  reescribir el ES salvo typos. En el EN, la cabecera debe incluir:
  `This document is in English. [Versión en español](./README.md)`.

## Objetivo

1. **Revisar ortografía y redacción** del archivo fuente (español) y **aplicar correcciones en el mismo archivo**.
2. **Alinear el contenido factual** con el estado actual del repo: rutas, scripts, Firebase, variables de entorno, etc.

## Alcance en Ayudando-Ando

Documentación principal en **`README.md`**. Comandos del agente en **`.cursor/commands/`**.

Si el usuario adjunta otro `.md`, corregir ortografía y alinear hechos; no inventar secciones que no existan en el repo.

## Pasos para el agente

1. **Leer** los archivos `@` indicados.
2. **Corregir** ortografía, tildes, puntuación y redacción breve sin cambiar alcance técnico.
3. **Contrastar con el código**:
   - `package.json` — scripts, dependencias, `pnpm`
   - `src/app/` — rutas reales (`/`, `/donar`, `/transparencia`, `/admin`)
   - `src/lib/site-config/` — Firestore + fallback env/JSON
   - `src/lib/firebase/` — auth admin, sesión
   - `.env.example` — variables documentadas
   - `firestore.rules`, `firebase.json`
   - Assets: `public/logo-ayudando-ando.png`
4. **Actualizar** tablas, listas de rutas y comandos si están desactualizados.
5. **Resumen final** al usuario: archivos tocados y cambios factuales aplicados.

## Restricciones

- No eliminar secciones enteras salvo petición explícita.
- No añadir narrativa nueva más allá de alinear hechos del repo.
- Respuesta al usuario en **español**.
- **No commitear** salvo petición explícita (`/auto-commit`).
