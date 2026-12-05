# bestpoint

An Express application for browsing places and managing place listings and reviews.

[Repository](https://github.com/MirzaAlbab/bestpoint)

## Features

- Place and review routes
- Passport-based account authentication
- Author and ObjectId middleware
- Joi schemas and EJS templates

## Technology

`ejs` ^3.1.10 · `express` ^4.19.2 · `mongoose` ^8.5.1

## Getting started

Install Node.js and start a local MongoDB instance.

```bash
git clone https://github.com/MirzaAlbab/bestpoint.git
cd bestpoint
```

```bash
npm ci
export SESSION_SECRET="$(openssl rand -hex 32)"
node app.js
```

Open [http://localhost:3000](http://localhost:3000). Review `app.js` to change the MongoDB connection or listening port.

## Development and checks

Run `npm test` for session configuration checks. Exercise create, read, update, and delete flows against a disposable development database.

## Project structure

- `config/` — Application configuration
- `controllers/` — Request handlers
- `middleware/` — Request middleware
- `models/` — Data models
- `public/` — Public web assets and entry points
- `routes/` — HTTP route definitions
- `schemas/` — Validation schemas
- `seeds/` — Development seed scripts

## Project notes

Set `SESSION_SECRET` to a private unpredictable value of at least 32 characters (never commit it). Sessions are stored in MongoDB; set `MONGODB_URI` if not using local MongoDB. In production set `NODE_ENV=production`, deploy behind a trusted HTTPS-terminating reverse proxy, and configure proxy trust for your deployment before accepting forwarded headers. Secure cookies require HTTPS. The application still needs CSRF protection for authenticated writes before public deployment.

## License

Original project code is available under the [MIT License](LICENSE). Third-party libraries, templates, datasets, and assets retain their own terms and attribution.
