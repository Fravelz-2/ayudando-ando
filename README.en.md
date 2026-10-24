<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">Ayudando Ando</h1>

<p align="center">
  <img src="assets/readme-hero.jpg" alt="Black, paper, and red banner of Ayudando Ando" width="100%">
</p>

<p align="center">A donation and transparency site. The web app is built. The repo is private.</p>

Deployed at [ayudando-ando.vercel.app](https://ayudando-ando.vercel.app), with Firebase, CI, and tests. To show it, the promised fundraising and expenses have to actually be visible.

<p align="center">
  <a href="https://github.com/FraVelz/ayudando-ando/actions/workflows/ci.yml"><img src="https://github.com/FraVelz/ayudando-ando/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
</p>

<p align="center">
  <a href="https://skillicons.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,firebase,tailwind,pnpm&theme=dark&perline=6">
      <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,firebase,tailwind,pnpm&theme=light&perline=6">
      <img alt="Next.js, React, TypeScript, Firebase, Tailwind, pnpm" src="https://skillicons.dev/icons?i=nextjs,react,ts,firebase,tailwind,pnpm&perline=6">
    </picture>
  </a>
</p>

## ✨ Features

- Donation and transparency site.
- Firebase, CI, and `pnpm test`.
- Private, and with no license.

> [!NOTE]
> The web app is built. Showing it requires fundraising and expenses to be visible, not only promised.

## 🛠️ Tech stack

- **Next.js and React** — the site.
- **Firebase** — campaign data.
- **pnpm** — scripts and tests.

## 🚀 Quick start

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

> [!IMPORTANT]
> Copy `.env.example` to `.env.local`. Without Firebase the transparency page has no figures.

## 📖 Usage

`pnpm test` runs the suite. `pnpm dev` opens the local site.

> [!TIP]
> Before a demo, open the expenses page and check that there are figures, not an empty block.

## 🤝 Contributing

> [!CAUTION]
> Private repo and no license. The transparency promise does not hold if expenses are not visible.

Repository by [FraVelz](https://github.com/FraVelz). It is still private.

> [!WARNING]
> Do not commit `.env.local`. Firebase keys stay out of git.

## 📄 License

This repository does not include a license file.
