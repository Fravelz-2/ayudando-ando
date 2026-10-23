# Autocommit — Ayudando-Ando (Next.js)

Usar cuando el usuario pida **hacer commit** del trabajo actual. Mensajes **Conventional Commits**, coherentes con
`git log` de este repo. **No** hacer `git push` salvo petición explícita.

## Prohibido (Cursor / co-autor)

- **Nunca** dejar `Co-authored-by: Cursor` (ni variantes) en el mensaje del commit.
- **Nunca** hacer push si `git log -1 --format=%B` muestra un trailer de Cursor o de otro agente/IDE.
- **No** usar solo `git commit -m "..."` desde el agente: usar **`git commit -F`** con un archivo de mensaje limpio.
- Tras cada commit, **obligatorio**: `git log -1 --format=%B` → si hay trailer, `git commit --amend -F` con el mismo texto sin trailer.
- Si ya se publicó con trailer y el usuario lo pide: reescribir historial y `git push --force-with-lease` solo con petición explícita.

Cumplir siempre [`.cursor/rules/git-commits.mdc`](../rules/git-commits.mdc).

## Cuándo ejecutar

- Invocación de **`/auto-commit`** o petición explícita de **commit** / **autocommit**.
- **No** commitear si el usuario no lo pidió.

## Antes de commitear

1. `git status` — staged y unstaged.
2. `git diff` — qué entra en el commit.
3. `git log -15 --oneline` — tono reciente.
4. **Respetar borrados:** si el diff elimina líneas o archivos, **no restaurarlos** salvo petición explícita.

**No** incluir `.env`, credenciales Firebase ni artefactos de build (`.next/`, etc.) salvo que el usuario lo pida.

## Ámbitos (`scope`) habituales en este repo

`admin`, `donate`, `transparency`, `home`, `layout`, `theme`, `firebase`, `seo`, `a11y`, `cursor`, `deps`, `ci`.

Rutas de referencia: `src/app/`, `src/features/`, `src/components/`, `src/lib/`, `src/data/`,
`README.md`, `.cursor/`, `firestore.rules`.

## Formas de mensaje

### A) Formato lista — varias áreas en un commit

```text
<type>(<scope>): <acción en imperativo, inglés, sin punto final>
```

```text
feat(admin): add Firebase auth panel for site config

feat(transparency): load ledger from Firestore with env fallback
chore(cursor): add agent rules and commands for ayudando-ando
```

### B) Formato clásico — un solo tema

```text
feat(donate): show Nequi holder and PayPal.me on donate page
```

## Tipos

| Tipo              | Uso aquí                                     |
| ----------------- | -------------------------------------------- |
| `feat`            | UI, rutas, panel admin, integración Firebase |
| `fix`             | Bugs, regresiones, CI                        |
| `docs`            | `README`, `.cursor/commands/`                |
| `refactor`        | Reorganización sin cambio de comportamiento  |
| `style` / `chore` | Prettier, tokens, deps, scripts              |
| `perf`            | LCP, bundles, imágenes                       |
| `ci`              | `.github/workflows/`                         |

## Commit (obligatorio con `-F`)

```bash
cat > /tmp/commit-msg.txt <<'EOF'
feat(admin): add Firebase session and site config API

chore(cursor): add agent rules and commands
EOF
git commit -F /tmp/commit-msg.txt
git log -1 --format=%B
```

## Reglas

- Mensaje en **inglés**; respuesta al chat en **español**.
- Hook rechazado → corregir y **nuevo** commit; sin `--no-verify` salvo petición explícita.

## Comandos relacionados

- Documentación: **`/update-docs`**.
- Config del sitio (Firestore): **`/update-site-config`**.
- Auditoría: **`/problems-search`** (no implica commit).
