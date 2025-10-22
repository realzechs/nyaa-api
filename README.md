# Nyaa API

A **Cloudflare Worker API** for scraping [Nyaa](https://nyaa.si) and [Sukebei Nyaa](https://sukebei.nyaa.si) torrents. Built with **TypeScript**, **Hono**, and **LinkeDOM**, this project exposes endpoints to fetch torrent listings and details for both sites.

> ⚠️ This project is intended for educational purposes and self-hosting. Do not use it to violate copyright laws.

---

## Features

* Supports both **Nyaa** and **Sukebei**.
* Unified API with similar query parameters.
* Fetch torrent listings and individual torrent details.
* Can be self-hosted using Cloudflare Workers.

---

## Endpoints

### Nyaa

| Method | Path        | Description                       | Query Params                              |
| ------ | ----------- | --------------------------------- | ----------------------------------------- |
| GET    | `/`         | Search torrents on Nyaa           | `q` (query), `f` (filter), `c` (category) |
| GET    | `/view/:id` | Fetch details of a single torrent | `id` - torrent ID                         |


```
http://127.0.0.1:8787/?f=0&c=1_0&q=sample
http://127.0.0.1:8787/view/123456
```

---

### Sukebei

| Method | Path                | Description                       | Query Params                              |
| ------ | ------------------- | --------------------------------- | ----------------------------------------- |
| GET    | `/sukebei`          | Search torrents on Sukebei        | `q` (query), `f` (filter), `c` (category) |
| GET    | `/sukebei/view/:id` | Fetch details of a single torrent | `id` - torrent ID                         |

Example URLs:

```
http://127.0.0.1:8787/sukebei?f=2&c=1_4&q=example
http://127.0.0.1:8787/sukebei/view/123456
```

---

## Query Parameters

This API supports the same query parameters as the official sites:

* `q` - search query string
* `f` - filter (`0` = all, `1` = trusted only, etc.)
* `c` - category (e.g., `1_0` = Anime, `1_4` = Manga, etc.)

> Same parameters work for both Nyaa and Sukebei endpoints.

---

## Getting Started (Local Development)

### Installation

1. Clone the repo:

```bash
git clone https://github.com/realzechs/nyaa-api.git
cd nyaa-api
```

2. Install dependencies:

```bash
npm install
```

3. Start the local worker:

```bash
wrangler dev
```

This will start a local development server at `http://127.0.0.1:8787`.

---

## Deployment


```bash
wrangler publish
```

---

## Dependencies

* [Hono](https://hono.dev/) - Minimal TypeScript HTTP framework for Cloudflare Workers
* [LinkeDOM](https://github.com/WebReflection/linkedom) - DOM parser for scraping
* TypeScript & Node.js types

---

## Notes

* This project scrapes Nyaa and Sukebei; it does not host any torrent files.
* All requests are proxied and parsed from the original site.
* Use responsibly and deploy your own instance.

---
