# Ayudando-Ando

[Versión en español](./README.md)

Site for the Ayudando-Ando social project: introduction, public income and spending, and donation channels.

| | |
| --- | --- |
| Autor | [Fravelz](https://github.com/FraVelz) |
| Licencia | This repository does not include a license file. |
| Sitio | https://ayudando-ando.vercel.app |

## Stack

- Next.js, React, TypeScript, Tailwind CSS
- Firebase
- pnpm

## Base layout

Repository skeleton. Inner files change; these pieces stay.

```text
src/
  app/          routes
  components/   UI
  features/     site areas
  lib/          data and session
  data/         base content
```

## Run

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```
