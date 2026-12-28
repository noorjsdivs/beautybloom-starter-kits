<div align="center">

<a href="https://beauty.reactbd.com">
  <img src=".github/assets/cover.jpg" alt="Beauty Bloom starter kit: a Next.js e-commerce storefront, admin dashboard, seller portal and mobile app, with a Postman collection" width="100%" />
</a>

# Beauty Bloom: full-stack e-commerce starter kit

**A free Next.js 16, Express 5 and Expo starter for an online beauty store, with the complete Postman collection from the course.**

[**Live store**](https://beauty.reactbd.com) ·
[**Live dashboard**](https://admin.beauty.reactbd.com) ·
[**Documentation**](https://preview.beauty.reactbd.com/docs/overview) ·
[**Watch the course**](https://youtu.be/X2MfreAC4zU) ·
[**Postman collection**](#postman-collection) ·
[**Get the full source code**](https://buymeacoffee.com/reactbd/e/596953)

[![Check](https://github.com/noorjsdivs/beautybloom-starter-kits/actions/workflows/ci.yml/badge.svg)](https://github.com/noorjsdivs/beautybloom-starter-kits/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Express 5](https://img.shields.io/badge/Express-5-000000?logo=express)
![Expo SDK 58](https://img.shields.io/badge/Expo-SDK_58-000020?logo=expo)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)

</div>

## Start in one minute

You need [Node.js 24](https://nodejs.org) or newer and [pnpm 11](https://pnpm.io/installation). You don't need a database, an account or any keys.

```bash
git clone https://github.com/noorjsdivs/beautybloom-starter-kits.git
cd beautybloom-starter-kits
pnpm install
pnpm dev
```

| App | Address |
| --- | --- |
| Storefront | <http://localhost:3000> |
| Admin dashboard | <http://localhost:3001> |
| Seller portal | <http://localhost:3001/seller> |
| REST API | <http://localhost:8000/api/health> |

For the mobile app, run `pnpm dev:mobile` and press `i` to open it in the iOS Simulator.

<img src=".github/assets/starter-screens.jpg" alt="The starter kit running: storefront, product page, admin dashboard, seller portal and iPhone app" width="100%" />

## What's in the kit

| Folder | What it is | Built with |
| --- | --- | --- |
| `apps/web` | Storefront: categories, product cards, and a product page with weights, sizes and reviews | Next.js 16, Tailwind CSS 4 |
| `apps/admin` | Sales overview, orders and products, plus the seller portal | Next.js 16, Tailwind CSS 4 |
| `apps/api` | Read-only REST API with search, filters, paging and one error format | Express 5 |
| `apps/mobile` | Product list and product screen | Expo SDK 58, React Native |
| `packages/sample-data` | Typed sample records and every money rule, checked on each build | TypeScript |
| `packages/ui` | Colours, logo and shared pieces | React 19 |
| `postman` | The API collection and the iPhone app's collection, each with its environment | Postman |

```mermaid
flowchart LR
  data["packages/sample-data<br/>records and money rules"]
  data --> api["apps/api<br/>Express 5, port 8000"]
  data --> web["apps/web<br/>storefront, port 3000"]
  data --> admin["apps/admin<br/>dashboard and seller portal, port 3001"]
  data --> mobile["apps/mobile<br/>Expo app"]
  postman["postman<br/>collection"] -->|requests| api
```

The kit is a starting point. Sign-in, the basket, checkout, payments and the database are in the [full version](#the-full-version).

## Postman collection

437 requests in 40 folders, with 535 tests: every API route built in the course, from sign-up to refunds.

1. Download [the collection](postman/beauty-bloom-api.postman_collection.json) and [the environment](postman/beauty-bloom-local.postman_environment.json). On each page, use GitHub's **Download raw file** button.
2. In Postman, choose **Import** and drop in both files.
3. Pick **Beauty Bloom · local** as the environment. Its `baseUrl` is `http://localhost:8000/api`.
4. Start the API, then send **Foundations → Health**.

### The iPhone app's requests

A second, smaller collection has the 66 requests the iPhone app makes, in 8 folders, in the order the app is built.

1. Download [the app's collection](postman/beauty-bloom-mobile.postman_collection.json) and [its environment](postman/beauty-bloom-mobile.postman_environment.json), and import both.
2. Pick **Beauty Bloom · mobile** as the environment.
3. Run the folders from the top, because each one saves ids that the next one needs. Before **The people behind it**, fill in `adminEmail` and `adminPassword` with your own local administrator.

Use it only with a local test shop: it creates accounts and orders, and deletes an account at the end.

### Which API do they need?

Both collections are written for the full API that you build in the course. This kit answers the public reads: health, products, categories and brands. Everything else returns 404 here, and a few tests fail because the kit has no database, crawler blocking or filter counts.

Try the kit's API without Postman:

```bash
curl "http://localhost:8000/api/products?category=bath-and-body&sortBy=price-asc"
curl "http://localhost:8000/api/products/rosehip-face-oil"
curl "http://localhost:8000/api/categories/tree"
```

<details>
<summary>Every route in the kit's API</summary>

| Route | Options |
| --- | --- |
| `GET /api/health` | |
| `GET /api/products` | `search`, `category`, `sale=1`, `sortBy` (`newest`, `price-asc`, `price-desc`, `rating`, `off`), `page`, `perPage` |
| `GET /api/products/:idOrSlug` | |
| `GET /api/categories` | `parent=null` for the top level |
| `GET /api/categories/tree` | |
| `GET /api/brands` | `page`, `perPage` |

Every error has the same shape: `{ success, code, message, path, requestId }`.

</details>

## The full version

<a href="https://buymeacoffee.com/reactbd/e/596953">
  <img src=".github/assets/full-version.jpg" alt="The full Beauty Bloom source code: storefront, admin dashboard, seller portal, iPhone app and REST API" width="100%" />
</a>

| | Starter kit | Full source code |
| --- | :---: | :---: |
| Storefront product pages | ✅ | ✅ |
| Basket, guest checkout and order tracking | | ✅ |
| Stripe and cash on delivery | | ✅ |
| PostgreSQL with Drizzle ORM | | ✅ |
| Email and social sign-in | | ✅ |
| Admin dashboard | Overview | Every screen |
| Staff roles, packing, delivery and cash desk | | ✅ |
| Refunds, returns and quality checks | | ✅ |
| Seller portal | Overview | Listings, earnings and withdrawals |
| iPhone app | Two screens | The whole store |
| Emails, background jobs and reports | | ✅ |
| API docs and tests | | ✅ |

### [Get the full source code →](https://buymeacoffee.com/reactbd/e/596953)

Try it before you buy. The demo sign-ins are already filled in:

| Demo | Link |
| --- | --- |
| Store | <https://beauty.reactbd.com> |
| Admin dashboard | <https://admin.beauty.reactbd.com> |
| Seller portal | <https://admin.beauty.reactbd.com/signin?portal=seller> |
| Tour and documentation | <https://preview.beauty.reactbd.com> |

## The 19-hour course

<a href="https://youtu.be/X2MfreAC4zU">
  <img src=".github/assets/course.jpg" alt="Build a full-stack e-commerce store with Next.js 16, Express and PostgreSQL: a 19-hour course" width="100%" />
</a>

The free video course builds the API, storefront, dashboard and seller portal from an empty folder. [**Watch it on YouTube**](https://youtu.be/X2MfreAC4zU). Part two will build the mobile app: [subscribe](https://www.youtube.com/@reactjsBD) so you don't miss it.

## Work on the kit

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the storefront, the dashboard and the API |
| `pnpm dev:web`, `dev:admin`, `dev:api`, `dev:mobile` | Starts one of them |
| `pnpm check` | Builds, type-checks and lints everything, as GitHub does |
| `pnpm lint:fix` | Formats and fixes what it can |

**Add a product:** add a record to `packages/sample-data/src/catalog.ts` and put its picture, named after the slug, in `apps/web/public/products` and `apps/admin/public/products`. For the mobile app, add it to `apps/mobile/assets/products` and `apps/mobile/src/lib/pictures.ts`. The build stops with a message if a record breaks one of the store's rules.

**Change the look:** edit the colours in `packages/ui/src/theme.css`, and `apps/mobile/src/lib/theme.ts` for the app.

**Change a port:** copy `.env.example` to `.env`.

## Links

- **Website:** [reactbd.com](https://reactbd.com)
- **YouTube:** [@reactjsBD](https://www.youtube.com/@reactjsBD)
- **GitHub:** [@noorjsdivs](https://github.com/noorjsdivs)
- **Medium:** [@reactbd](https://medium.com/@reactbd)
- **Discord:** [Join the community](https://discord.gg/emtX5zCUku)
- **LinkedIn:** [Noor Mohammad](https://www.linkedin.com/in/noor-mohammad-ab2245193/)
- **X:** [@NoorMoh74531005](https://x.com/NoorMoh74531005)
- **Facebook:** [Noorlalu143](https://www.facebook.com/Noorlalu143/)
- **Instagram:** [@simplenoor143](https://www.instagram.com/simplenoor143/)
- **Support my work:** [Buy Me a Coffee](https://buymeacoffee.com/reactbd)

Found a problem? [Open an issue](https://github.com/noorjsdivs/beautybloom-starter-kits/issues). If the kit helps you, a ⭐ helps others find it.

## Licence

The full source code comes with a [ReactBD licence](https://reactbd.com/license). Rossi Botanica, its products and every person in the sample data are made up.

<div align="center">

Made by [ReactBD](https://reactbd.com) · [Live store](https://beauty.reactbd.com) · [**Get the full source code**](https://buymeacoffee.com/reactbd/e/596953)

</div>
